import { toDbDate, type DateOnly } from '../../src/common/date-only.js';
import {
  CategoryType,
  Prisma,
  type PrismaService,
  TransactionType,
} from '../../src/prisma/index.js';
import { seedSystemCategories } from '../../src/seed/system-categories.js';

/**
 * e2e 共用的資料庫工具（C 的整合測試基礎設施）。
 * app_test 是所有測試檔共用的（fileParallelism: false），每個檔案自己在 beforeEach 清資料，
 * 不要依賴別的測試檔留下的資料。
 */

/** 清空所有業務資料：users 會 CASCADE 到 accounts、transactions、loans、bills、goals；系統分類也一起清 */
export async function resetDb(prisma: PrismaService): Promise<void> {
  await prisma.$executeRawUnsafe('TRUNCATE users, categories CASCADE');
}

/**
 * 建 12 個系統分類（跟正式環境一樣，用 D 的 seedSystemCategories），回傳 code → id。
 * 例：`const categories = await seedCategories(prisma); categories.food`
 * resetDb 會把分類一起清掉，所以要在 resetDb 之後呼叫。
 */
export async function seedCategories(
  prisma: PrismaService,
): Promise<Record<string, string>> {
  await prisma.$transaction((tx) => seedSystemCategories(tx));
  const rows = await prisma.category.findMany({
    where: { userId: null },
    select: { code: true, id: true },
  });
  // 系統分類一定有 code（CHECK）；寫成 flatMap 讓型別收窄成 string
  return Object.fromEntries(
    rows.flatMap((r) => (r.code === null ? [] : [[r.code, r.id] as const])),
  );
}

/** 直接在資料庫建一個使用者（不走註冊 API），回傳 id；搭配 bearer(app, id) 取得 token */
export async function createUser(
  prisma: PrismaService,
  email: string,
): Promise<string> {
  const user = await prisma.user.create({
    data: { email, passwordHash: 'not-a-real-hash' },
    select: { id: true },
  });
  return user.id;
}

/**
 * 建一個分類，回傳 id。預設是系統分類（userId 是 null）、sortOrder 1、啟用中；系統分類的 code 必須唯一。
 * 帶 userId 時是自訂分類：code 存 null，第二個參數只當名稱（同一個使用者、同類型的啟用中分類不能重名）。
 */
export async function createCategory(
  prisma: PrismaService,
  code: string,
  type: CategoryType,
  opts: { sortOrder?: number; isActive?: boolean; userId?: string } = {},
): Promise<string> {
  const c = await prisma.category.create({
    data: {
      // 自訂分類（帶 userId）沒有 code（CHECK categories_code_only_system），code 參數只當名稱
      code: opts.userId ? null : code,
      name: code,
      type,
      sortOrder: opts.sortOrder ?? 1,
      isActive: opts.isActive ?? true,
      userId: opts.userId ?? null,
    },
    select: { id: true },
  });
  return c.id;
}

/** 直接在資料庫建一筆交易（不走 API），金額是字串 */
export async function createTransaction(
  prisma: PrismaService,
  data: {
    userId: string;
    accountId: string;
    transactionType: TransactionType;
    amount: string;
    transactionDate: DateOnly;
    categoryId?: string;
    toAccountId?: string;
  },
): Promise<void> {
  await prisma.transaction.create({
    data: {
      userId: data.userId,
      accountId: data.accountId,
      transactionType: data.transactionType,
      amount: new Prisma.Decimal(data.amount),
      transactionDate: toDbDate(data.transactionDate),
      categoryId: data.categoryId ?? null,
      toAccountId: data.toAccountId ?? null,
    },
  });
}
