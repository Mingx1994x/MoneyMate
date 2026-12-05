import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { CategoryType, PrismaService } from '../src/prisma/index.js';
import { createTestApp } from './utils/create-test-app.js';
import { createCategory, createUser, resetDb } from './utils/db.js';
import { bearer } from './utils/test-token.js';

const { income, expense } = CategoryType;

describe('分類 API（e2e）', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;
  let userId: string;
  let auth: string;

  const list = (query = '') =>
    request(app.getHttpServer())
      .get(`/api/v1/categories${query}`)
      .set('Authorization', auth);
  /** 回應的 items 依序取出 code（res.body 是 any，先收窄型別） */
  const codes = (body: unknown) =>
    (body as { items: { code: string }[] }).items.map((c) => c.code);

  beforeAll(async () => {
    app = await createTestApp();
    prisma = app.get(PrismaService);
  });

  beforeEach(async () => {
    await resetDb(prisma);
    userId = await createUser(prisma, 'c-categories@example.com');
    auth = await bearer(app, userId);
    // 跟 D 的 seed 一樣：收入、支出各自從 1 開始，「其他」是 99；故意打亂建立順序
    await createCategory(prisma, 'other_expense', expense, { sortOrder: 99 });
    await createCategory(prisma, 'food', expense, { sortOrder: 1 });
    await createCategory(prisma, 'other_income', income, { sortOrder: 99 });
    await createCategory(prisma, 'salary', income, { sortOrder: 1 });
    await createCategory(prisma, 'transport', expense, { sortOrder: 2 });
  });

  afterAll(async () => {
    await resetDb(prisma);
    await app?.close();
  });

  it('全部：先收入再支出，同類型依 sortOrder，「其他」排在該類型最後', async () => {
    const res = await list().expect(200);
    expect(codes(res.body)).toEqual([
      'salary',
      'other_income',
      'food',
      'transport',
      'other_expense',
    ]);
  });

  it('回應欄位：id、code、name、type、sortOrder、isActive，不含 userId', async () => {
    const res = await list('?type=income').expect(200);
    const { items } = res.body as { items: Record<string, unknown>[] };
    expect(Object.keys(items[0] ?? {}).sort()).toEqual([
      'code',
      'id',
      'isActive',
      'name',
      'sortOrder',
      'type',
    ]);
  });

  it.each([
    ['income', ['salary', 'other_income']],
    ['expense', ['food', 'transport', 'other_expense']],
  ])('?type=%s 只回該類型', async (type, expected) => {
    const res = await list(`?type=${type}`).expect(200);
    expect(codes(res.body)).toEqual(expected);
  });

  it('停用的分類不列出', async () => {
    await createCategory(prisma, 'insurance', expense, {
      sortOrder: 3,
      isActive: false,
    });
    const res = await list('?type=expense').expect(200);
    expect(codes(res.body)).not.toContain('insurance');
  });

  it('includeInactive=true：一併列出停用的分類（isActive 是 false）', async () => {
    await createCategory(prisma, 'insurance', expense, {
      sortOrder: 3,
      isActive: false,
    });
    const res = await list('?type=expense&includeInactive=true').expect(200);
    expect(codes(res.body)).toEqual([
      'food',
      'transport',
      'insurance',
      'other_expense',
    ]);
    const { items } = res.body as {
      items: { code: string; isActive: boolean }[];
    };
    expect(items.find((c) => c.code === 'insurance')?.isActive).toBe(false);
    expect(items.find((c) => c.code === 'food')?.isActive).toBe(true);
  });

  it('includeInactive=false 和沒帶一樣', async () => {
    await createCategory(prisma, 'insurance', expense, {
      sortOrder: 3,
      isActive: false,
    });
    const res = await list('?includeInactive=false').expect(200);
    expect(codes(res.body)).not.toContain('insurance');
  });

  it.each(['yes', '1', ''])(
    '?includeInactive=%j 不合法：400 VALIDATION_FAILED',
    async (value) => {
      const res = await list(`?includeInactive=${value}`).expect(400);
      expect(res.body).toMatchObject({ code: 'VALIDATION_FAILED' });
    },
  );

  it('看得到自己的自訂分類（code 是 null），看不到別人的', async () => {
    const otherId = await createUser(prisma, 'c-other@example.com');
    await createCategory(prisma, '別人的寵物', expense, { userId: otherId });
    await createCategory(prisma, '我的寵物', expense, {
      userId,
      sortOrder: 50,
    });
    const res = await list('?type=expense').expect(200);
    const { items } = res.body as {
      items: { code: string | null; name: string }[];
    };
    expect(items.map((c) => c.name)).toEqual([
      'food',
      'transport',
      '我的寵物',
      'other_expense',
    ]);
    expect(items[2].code).toBeNull();
  });

  it('沒有任何分類：items 是空陣列', async () => {
    await resetDb(prisma);
    userId = await createUser(prisma, 'c-categories@example.com');
    auth = await bearer(app, userId);
    const res = await list().expect(200);
    expect(res.body).toEqual({ items: [] });
  });

  it.each(['transfer', 'Income', ''])(
    '?type=%j 不合法：400 VALIDATION_FAILED',
    async (type) => {
      const res = await list(`?type=${type}`).expect(400);
      expect(res.body).toMatchObject({ code: 'VALIDATION_FAILED' });
    },
  );
});
