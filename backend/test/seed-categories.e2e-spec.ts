import type { INestApplication } from '@nestjs/common';
import type { App } from 'supertest/types.js';
import { PrismaService } from '../src/prisma/index.js';
import {
  SYSTEM_CATEGORIES,
  seedSystemCategories,
} from '../src/seed/system-categories.js';
import { createTestApp } from './utils/create-test-app.js';

/** 系統分類 seed（FR-12）：要能重複執行，而且不動使用者的資料 */
describe('系統分類 seed（e2e）', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;

  const run = (): Promise<number> =>
    prisma.$transaction((tx) => seedSystemCategories(tx));

  beforeAll(async () => {
    app = await createTestApp();
    prisma = app.get(PrismaService);
  });

  beforeEach(async () => {
    await prisma.$executeRawUnsafe('TRUNCATE users, categories CASCADE');
  });

  afterAll(async () => {
    await prisma?.$executeRawUnsafe('TRUNCATE users, categories CASCADE');
    await app?.close();
  });

  it('空的資料庫：建立 12 個系統分類（user_id 是 null、啟用中）', async () => {
    expect(await run()).toBe(12);
    const rows = await prisma.category.findMany({ orderBy: { code: 'asc' } });
    expect(rows).toHaveLength(12);
    expect(rows.every((r) => r.userId === null && r.isActive)).toBe(true);
    expect(new Set(rows.map((r) => r.code))).toEqual(
      new Set(SYSTEM_CATEGORIES.map((c) => c.code)),
    );
    const food = rows.find((r) => r.code === 'food');
    expect(food).toMatchObject({ name: '飲食', type: 'expense', sortOrder: 1 });
  });

  it('重複執行：還是 12 個，id 不變', async () => {
    await run();
    const before = await prisma.category.findMany({ orderBy: { code: 'asc' } });
    await run();
    await run();
    const after = await prisma.category.findMany({ orderBy: { code: 'asc' } });
    expect(after).toHaveLength(12);
    expect(after.map((r) => r.id)).toEqual(before.map((r) => r.id));
  });

  it('名稱、順序被改掉後，重跑會改回來', async () => {
    await run();
    await prisma.category.updateMany({
      where: { code: 'food' },
      data: { name: '亂改', sortOrder: 50 },
    });
    await run();
    expect(
      await prisma.category.findFirst({ where: { code: 'food' } }),
    ).toMatchObject({
      name: '飲食',
      sortOrder: 1,
    });
  });

  it('類型被改掉後，重跑會改回來（update 也寫 type）', async () => {
    await run();
    await prisma.category.updateMany({
      where: { code: 'salary' },
      data: { type: 'expense' },
    });
    await run();
    expect(
      (await prisma.category.findFirst({ where: { code: 'salary' } }))?.type,
    ).toBe('income');
  });

  it('兩個 seed 同時執行：都成功，還是 12 個（沒有 unique 衝突）', async () => {
    await Promise.all([run(), run(), run()]);
    expect(await prisma.category.count()).toBe(12);
  });

  it('被停用的分類，重跑不會又打開', async () => {
    await run();
    await prisma.category.updateMany({
      where: { code: 'tax' },
      data: { isActive: false },
    });
    await run();
    expect(
      (await prisma.category.findFirst({ where: { code: 'tax' } }))?.isActive,
    ).toBe(false);
  });

  it('不會刪除或改動別的分類，也不會動使用者的資料', async () => {
    const user = await prisma.user.create({
      data: { email: 'seed-check@test.local', passwordHash: 'x' },
    });
    const custom = await prisma.category.create({
      data: { userId: user.id, name: '我的分類', type: 'expense' },
    });
    await run();
    expect(await prisma.category.count()).toBe(13);
    expect(
      await prisma.category.findUnique({ where: { id: custom.id } }),
    ).toMatchObject({ code: null, name: '我的分類', userId: user.id });
    expect(await prisma.user.count()).toBe(1);
  });

  it('使用者有跟系統分類同名、同類型的自訂分類（P1）：重跑照常，兩邊都不受影響', async () => {
    await run();
    const user = await prisma.user.create({
      data: { email: 'seed-same-name@test.local', passwordHash: 'x' },
    });
    // 實際上 categories service 不讓使用者建跟系統分類同名的分類；這裡直接寫資料庫，確認 seed 只看 code
    const custom = await prisma.category.create({
      data: { userId: user.id, name: '交通', type: 'expense', sortOrder: 50 },
    });
    await run();
    expect(await prisma.category.count()).toBe(13);
    expect(
      await prisma.category.findUnique({ where: { id: custom.id } }),
    ).toMatchObject({ code: null, name: '交通', sortOrder: 50 });
    expect(
      await prisma.category.findFirst({ where: { code: 'transport' } }),
    ).toMatchObject({ userId: null, name: '交通', sortOrder: 2 });
  });
});
