import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { ClockService } from '../src/clock/clock.service.js';
import {
  CategoryType,
  PrismaService,
  TransactionType,
} from '../src/prisma/index.js';
import { createTestApp } from './utils/create-test-app.js';
import {
  createCategory,
  createTransaction,
  createUser,
  resetDb,
  seedCategories,
} from './utils/db.js';
import { FakeClock } from './utils/fake-clock.js';
import { bearer } from './utils/test-token.js';

const TODAY = '2026-11-20';
const MISSING_ID = '5c3a1e8f-7d2b-4f6a-b9e0-1d4c7a2f8b36';

type Category = {
  id: string;
  code: string | null;
  name: string;
  type: string;
  sortOrder: number;
  isActive: boolean;
};

/**
 * 自訂分類（P1，PRD 15.13）：POST、PATCH、DELETE /categories。
 * - 只能改自己的分類；系統分類、別人的分類一律 404
 * - 同類型不能跟啟用中的系統分類或自己的分類同名；停用的不算
 * - 每種類型最多 10 個啟用中的自訂分類；停用的不算
 * - 用過的分類不能刪，只能停用；停用後歷史交易、帳單保留，帳單照常繳費
 * 規則編號（R1–R13）見 docs/spec-custom-categories.md
 */
describe('自訂分類（e2e）', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;
  let clock: FakeClock;
  let userId: string;
  let auth: string;
  let otherId: string;
  let otherAuth: string;
  let categories: Record<string, string>;
  let bankId: string;

  const http = () => request(app.getHttpServer());
  const post = (body: Record<string, unknown>, as = auth) =>
    http().post('/api/v1/categories').set('Authorization', as).send(body);
  const patch = (id: string, body: Record<string, unknown>, as = auth) =>
    http()
      .patch(`/api/v1/categories/${id}`)
      .set('Authorization', as)
      .send(body);
  const del = (id: string, as = auth) =>
    http().delete(`/api/v1/categories/${id}`).set('Authorization', as);
  const create = async (name: string, type = 'expense') => {
    const res = await post({ name, type }).expect(201);
    return res.body as Category;
  };
  /** GET /categories 的名稱，依回應順序 */
  const listNames = async (type = 'expense', as = auth, query = '') => {
    const res = await http()
      .get(`/api/v1/categories?type=${type}${query}`)
      .set('Authorization', as)
      .expect(200);
    return (res.body as { items: Category[] }).items.map((c) => c.name);
  };
  const expectError = (
    res: request.Response,
    status: number,
    code: string,
    field?: string,
  ) => {
    expect(res.status).toBe(status);
    expect(res.body).toMatchObject({
      code,
      details:
        field === undefined ? [] : [expect.objectContaining({ field, code })],
    });
  };

  beforeAll(async () => {
    clock = FakeClock.onTaipeiDate(TODAY);
    app = await createTestApp({
      override: (b) => b.overrideProvider(ClockService).useValue(clock),
    });
    prisma = app.get(PrismaService);
  });

  beforeEach(async () => {
    clock.setTaipeiDate(TODAY);
    await resetDb(prisma);
    categories = await seedCategories(prisma);
    userId = await createUser(prisma, 'c-custom@example.com');
    otherId = await createUser(prisma, 'c-custom-other@example.com');
    auth = await bearer(app, userId);
    otherAuth = await bearer(app, otherId);
    bankId = (
      await prisma.account.create({
        data: {
          userId,
          name: '銀行',
          accountType: 'bank',
          openingBalance: 100000,
        },
        select: { id: true },
      })
    ).id;
  });

  afterAll(async () => {
    await resetDb(prisma);
    await app?.close();
  });

  describe('POST /categories', () => {
    it('新增：201，code 是 null、sortOrder 50；列表排在系統分類之後、「其他」之前（R3）', async () => {
      const res = await post({ name: '寵物', type: 'expense' }).expect(201);
      expect(res.body).toEqual({
        id: expect.any(String) as string,
        code: null,
        name: '寵物',
        type: 'expense',
        sortOrder: 50,
        isActive: true,
      });
      const row = await prisma.category.findUniqueOrThrow({
        where: { id: (res.body as Category).id },
      });
      expect(row).toMatchObject({ userId, code: null, isActive: true });

      const names = await listNames();
      expect(names.at(-2)).toBe('寵物');
      expect(names.at(-1)).toBe('其他');
      expect(names).toHaveLength(10);
    });

    it('自訂分類之間依名稱排（R12）；收入、支出各自排', async () => {
      await create('Cat');
      await create('Bird');
      await create('Tips', 'income');
      expect(await listNames()).toEqual([
        '飲食',
        '交通',
        '生活',
        '住房',
        '貸款還款',
        '保險',
        '稅費',
        '訂閱',
        'Bird',
        'Cat',
        '其他',
      ]);
      expect(await listNames('income')).toEqual([
        '薪資',
        '投資收入',
        'Tips',
        '其他收入',
      ]);
    });

    it('名稱去除前後空白', async () => {
      expect((await create('  寵物  ')).name).toBe('寵物');
    });

    it.each(['', '   ', '一'.repeat(31)])(
      '名稱 %j 不合法：400 NAME_INVALID',
      async (name) => {
        expectError(
          await post({ name, type: 'expense' }),
          400,
          'NAME_INVALID',
          'name',
        );
        expect(await prisma.category.count({ where: { userId } })).toBe(0);
      },
    );

    it('名稱剛好 30 字可以', async () => {
      await create('一'.repeat(30));
    });

    it.each([
      ['沒帶 type', { name: '寵物' }],
      ['type 是 transfer', { name: '寵物', type: 'transfer' }],
      ['自己帶 code', { name: '寵物', type: 'expense', code: 'pet' }],
    ])('%s：400 VALIDATION_FAILED', async (_label, body) => {
      const res = await post(body);
      expect(res.status).toBe(400);
      expect(res.body).toMatchObject({ code: 'VALIDATION_FAILED' });
      expect(await prisma.category.count({ where: { userId } })).toBe(0);
    });

    it('跟同類型的系統分類同名：409 CATEGORY_NAME_TAKEN；不同類型可以', async () => {
      expectError(
        await post({ name: '飲食', type: 'expense' }),
        409,
        'CATEGORY_NAME_TAKEN',
        'name',
      );
      await create('飲食', 'income');
    });

    it('系統分類被停用後，名字可以用', async () => {
      await prisma.category.updateMany({
        where: { code: 'tax' },
        data: { isActive: false },
      });
      await create('稅費');
    });

    it('跟自己啟用中的分類同名：409 CATEGORY_NAME_TAKEN', async () => {
      await create('寵物');
      expectError(
        await post({ name: '寵物', type: 'expense' }),
        409,
        'CATEGORY_NAME_TAKEN',
        'name',
      );
      expect(await prisma.category.count({ where: { userId } })).toBe(1);
    });

    it('同時送兩次同名：一個 201、一個 409，只建立一筆', async () => {
      const results = await Promise.all([
        post({ name: '寵物', type: 'expense' }),
        post({ name: '寵物', type: 'expense' }),
      ]);
      const statuses = results.map((r) => r.status).sort((a, b) => a - b);
      expect(statuses).toEqual([201, 409]);
      expect(await prisma.category.count({ where: { userId } })).toBe(1);
    });

    it('自己停用的分類不算重名：可以再建同名的', async () => {
      const old = await create('寵物');
      await patch(old.id, { isActive: false }).expect(200);
      const again = await create('寵物');
      expect(again.id).not.toBe(old.id);
    });

    it('別人有同名的分類不影響；別人看不到我的分類', async () => {
      await post({ name: '寵物', type: 'expense' }, otherAuth).expect(201);
      await create('寵物');
      expect(await listNames('expense', otherAuth)).toContain('寵物');
      expect(
        (await listNames('expense', otherAuth)).filter((n) => n === '寵物'),
      ).toHaveLength(1);
    });

    it('同類型最多 10 個啟用中的：第 11 個 409 CATEGORY_LIMIT_REACHED；收入不受影響（R11）', async () => {
      for (let i = 1; i <= 10; i++) await create(`支出 ${i}`);
      expectError(
        await post({ name: '支出 11', type: 'expense' }),
        409,
        'CATEGORY_LIMIT_REACHED',
      );
      expect(
        await prisma.category.count({ where: { userId, type: 'expense' } }),
      ).toBe(10);
      await create('收入 1', 'income');
    });

    it('停用的不算上限：停用一個之後可以再新增（R11）', async () => {
      const first = await create('支出 1');
      for (let i = 2; i <= 10; i++) await create(`支出 ${i}`);
      await patch(first.id, { isActive: false }).expect(200);
      await create('支出 11');
    });

    it('上限是每個人分開算：別人的分類不影響', async () => {
      for (let i = 1; i <= 10; i++) {
        const body = { name: `支出 ${i}`, type: 'expense' };
        await post(body, otherAuth).expect(201);
      }
      await create('支出 1');
    });

    it('新增的分類可以用來記帳', async () => {
      const pet = await create('寵物');
      const res = await http()
        .post('/api/v1/transactions')
        .set('Authorization', auth)
        .send({
          transactionType: 'expense',
          amount: '500',
          accountId: bankId,
          categoryId: pet.id,
          transactionDate: TODAY,
        })
        .expect(201);
      expect(res.body).toMatchObject({ categoryId: pet.id });
    });
  });

  describe('PATCH /categories/:id', () => {
    it('改名：200，列表跟著改', async () => {
      const pet = await create('寵物');
      const res = await patch(pet.id, { name: ' 毛小孩 ' }).expect(200);
      expect(res.body).toEqual({ ...pet, name: '毛小孩' });
      expect(await listNames()).toContain('毛小孩');
      expect(await listNames()).not.toContain('寵物');
    });

    it('名稱沒變（或空 body）：200，不會跟自己撞名', async () => {
      const pet = await create('寵物');
      await patch(pet.id, { name: '寵物' }).expect(200);
      await patch(pet.id, {}).expect(200);
    });

    it('帶 type：400 VALIDATION_FAILED，類型不變', async () => {
      const pet = await create('寵物');
      const res = await patch(pet.id, { type: 'income' });
      expect(res.status).toBe(400);
      expect(res.body).toMatchObject({ code: 'VALIDATION_FAILED' });
      const row = await prisma.category.findUniqueOrThrow({
        where: { id: pet.id },
      });
      expect(row.type).toBe(CategoryType.expense);
    });

    it.each([
      ['name', 'NAME_INVALID'],
      ['isActive', 'VALIDATION_FAILED'],
    ])('%s 傳 null：400 %s', async (field, code) => {
      const pet = await create('寵物');
      expectError(await patch(pet.id, { [field]: null }), 400, code, field);
    });

    it('改成同類型的系統分類名稱、或自己另一個分類的名稱：409 CATEGORY_NAME_TAKEN，名稱不變', async () => {
      const pet = await create('寵物');
      await create('學費');
      for (const name of ['飲食', '學費']) {
        expectError(
          await patch(pet.id, { name }),
          409,
          'CATEGORY_NAME_TAKEN',
          'name',
        );
      }
      const row = await prisma.category.findUniqueOrThrow({
        where: { id: pet.id },
      });
      expect(row.name).toBe('寵物');
    });

    it('停用：不出現在列表，也不能再用來記帳；歷史交易保留', async () => {
      const pet = await create('寵物');
      await createTransaction(prisma, {
        userId,
        accountId: bankId,
        transactionType: TransactionType.expense,
        amount: '300',
        transactionDate: TODAY,
        categoryId: pet.id,
      });
      const res0 = await patch(pet.id, { isActive: false }).expect(200);
      expect(res0.body).toMatchObject({ id: pet.id, isActive: false });

      expect(await listNames()).not.toContain('寵物');
      const all = await listNames('expense', auth, '&includeInactive=true');
      expect(all).toContain('寵物');
      const res = await http()
        .post('/api/v1/transactions')
        .set('Authorization', auth)
        .send({
          transactionType: 'expense',
          amount: '500',
          accountId: bankId,
          categoryId: pet.id,
          transactionDate: TODAY,
        });
      expectError(res, 400, 'CATEGORY_NOT_FOUND', 'categoryId');

      const list = await http()
        .get('/api/v1/transactions')
        .set('Authorization', auth)
        .expect(200);
      expect(list.body).toMatchObject({
        total: 1,
        items: [{ categoryId: pet.id, amount: '300.00' }],
      });
    });

    it('重新啟用：回到列表', async () => {
      const pet = await create('寵物');
      await patch(pet.id, { isActive: false }).expect(200);
      await patch(pet.id, { isActive: true }).expect(200);
      expect(await listNames()).toContain('寵物');
    });

    it('已經有同名的啟用中分類時不能重新啟用：409，維持停用', async () => {
      const old = await create('寵物');
      await patch(old.id, { isActive: false }).expect(200);
      await create('寵物');
      expectError(
        await patch(old.id, { isActive: true }),
        409,
        'CATEGORY_NAME_TAKEN',
        'name',
      );
      const row = await prisma.category.findUniqueOrThrow({
        where: { id: old.id },
      });
      expect(row.isActive).toBe(false);
    });

    it('重新啟用時已經 10 個啟用中：409 CATEGORY_LIMIT_REACHED，維持停用（R11）', async () => {
      const old = await create('舊的');
      await patch(old.id, { isActive: false }).expect(200);
      for (let i = 1; i <= 10; i++) await create(`支出 ${i}`);
      expectError(
        await patch(old.id, { isActive: true }),
        409,
        'CATEGORY_LIMIT_REACHED',
      );
      const row = await prisma.category.findUniqueOrThrow({
        where: { id: old.id },
      });
      expect(row.isActive).toBe(false);
    });

    it('停用中改成系統分類的名稱可以，但重新啟用時 409 CATEGORY_NAME_TAKEN，維持停用（R6、R7）', async () => {
      const pet = await create('寵物');
      await patch(pet.id, { isActive: false }).expect(200);
      await patch(pet.id, { name: '飲食' }).expect(200);
      expectError(
        await patch(pet.id, { isActive: true }),
        409,
        'CATEGORY_NAME_TAKEN',
        'name',
      );
      const row = await prisma.category.findUniqueOrThrow({
        where: { id: pet.id },
      });
      expect(row.isActive).toBe(false);
    });

    it('停用中改名可以；改成停用的分類名稱也不算撞名', async () => {
      const pet = await create('寵物');
      await patch(pet.id, { isActive: false }).expect(200);
      await patch(pet.id, { name: '舊寵物' }).expect(200);
      const other = await create('學費');
      await patch(other.id, { name: '舊寵物' }).expect(200);
    });

    it.each([
      ['系統分類', () => categories.food],
      ['不存在', () => MISSING_ID],
      ['不是 UUID', () => 'not-a-uuid'],
    ])('%s：404 CATEGORY_NOT_FOUND', async (_label, id) => {
      expectError(
        await patch(id(), { name: '改掉' }),
        404,
        'CATEGORY_NOT_FOUND',
      );
    });

    it('別人的分類：404，資料不變', async () => {
      const pet = await create('寵物');
      expectError(
        await patch(pet.id, { name: '改掉' }, otherAuth),
        404,
        'CATEGORY_NOT_FOUND',
      );
      const row = await prisma.category.findUniqueOrThrow({
        where: { id: pet.id },
      });
      expect(row.name).toBe('寵物');
    });

    it('帳單的分類停用後：照常繳費、產生下一期、取消繳費（Q17）', async () => {
      const pet = await create('寵物保險');
      const bill = await http()
        .post('/api/v1/bills')
        .set('Authorization', auth)
        .send({
          name: '寵物保險',
          amount: '800',
          categoryId: pet.id,
          accountId: bankId,
          dueDate: '2026-12-01',
          recurrence: 'monthly',
        })
        .expect(201);
      const billId = (bill.body as { id: string }).id;
      await patch(pet.id, { isActive: false }).expect(200);

      const paid = await http()
        .post(`/api/v1/bills/${billId}/pay`)
        .set('Authorization', auth)
        .expect(200);
      expect(paid.body).toMatchObject({
        bill: { status: 'paid', categoryId: pet.id },
        nextBill: { status: 'pending', categoryId: pet.id },
      });
      const row = await prisma.transaction.findUniqueOrThrow({
        where: { billId },
      });
      expect(row.categoryId).toBe(pet.id);

      await http()
        .post(`/api/v1/bills/${billId}/unpay`)
        .set('Authorization', auth)
        .expect(200);
      expect(await prisma.transaction.count({ where: { billId } })).toBe(0);
    });
  });

  describe('DELETE /categories/:id', () => {
    it('沒用過：204，資料刪除', async () => {
      const pet = await create('寵物');
      await del(pet.id).expect(204);
      expect(await prisma.category.count({ where: { id: pet.id } })).toBe(0);
      expect(await listNames()).not.toContain('寵物');
    });

    it('停用的也可以刪', async () => {
      const pet = await create('寵物');
      await patch(pet.id, { isActive: false }).expect(200);
      await del(pet.id).expect(204);
    });

    it('有交易：409 CATEGORY_IN_USE，分類還在', async () => {
      const pet = await create('寵物');
      await createTransaction(prisma, {
        userId,
        accountId: bankId,
        transactionType: TransactionType.expense,
        amount: '300',
        transactionDate: TODAY,
        categoryId: pet.id,
      });
      expectError(await del(pet.id), 409, 'CATEGORY_IN_USE');
      expect(await prisma.category.count({ where: { id: pet.id } })).toBe(1);
    });

    it('被帳單使用：409 CATEGORY_IN_USE', async () => {
      const pet = await create('寵物');
      await prisma.bill.create({
        data: {
          userId,
          name: '寵物保險',
          amount: 800,
          categoryId: pet.id,
          accountId: bankId,
          dueDate: new Date('2026-12-01T00:00:00.000Z'),
          dueDay: 1,
        },
      });
      expectError(await del(pet.id), 409, 'CATEGORY_IN_USE');
      expect(await prisma.category.count({ where: { id: pet.id } })).toBe(1);
    });

    it.each([
      ['系統分類', () => categories.food],
      ['不存在', () => MISSING_ID],
      ['不是 UUID', () => 'not-a-uuid'],
    ])('%s：404 CATEGORY_NOT_FOUND', async (_label, id) => {
      expectError(await del(id()), 404, 'CATEGORY_NOT_FOUND');
    });

    it('別人的分類：404，分類還在', async () => {
      const othersPet = await createCategory(
        prisma,
        '別人的寵物',
        CategoryType.expense,
        { userId: otherId },
      );
      expectError(await del(othersPet), 404, 'CATEGORY_NOT_FOUND');
      expect(await prisma.category.count({ where: { id: othersPet } })).toBe(1);
    });
  });
});
