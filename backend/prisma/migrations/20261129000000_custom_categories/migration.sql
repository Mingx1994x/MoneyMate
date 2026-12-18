-- P1 自訂分類（PRD 15.13）：自訂分類沒有 code，只有系統分類填寫
-- 清單與說明見 docs/data-dictionary.md「手動加在 migration 的規則」；自動測試在 test/db-constraints.e2e-spec.ts

-- AlterTable
ALTER TABLE "categories" ALTER COLUMN "code" DROP NOT NULL;

-- DropIndex：code 不再全域唯一
DROP INDEX "categories_code_key";

-- 以下為手動加入：Prisma schema 寫不出來的 CHECK 與部分唯一索引

-- 開放前不會有自訂分類；保險起見，先把自訂分類的 code 清成 null，下面的 CHECK 才加得上去
UPDATE "categories" SET "code" = NULL WHERE "user_id" IS NOT NULL;

-- categories：系統分類一定有 code、自訂分類一定沒有
ALTER TABLE "categories" ADD CONSTRAINT "categories_code_only_system"
  CHECK (("user_id" IS NULL) = ("code" IS NOT NULL));

-- categories：系統分類的 code 不重複（seed 用它新增或更新：ON CONFLICT ("code") WHERE "user_id" IS NULL）
CREATE UNIQUE INDEX "categories_system_code_key" ON "categories"("code") WHERE "user_id" IS NULL;

-- categories：同一位使用者、同類型的啟用中自訂分類不重名。停用的不算，名字可以再用；
-- 跟系統分類同名由 service 檢查（這個索引管不到 user_id 是 null 的列）
CREATE UNIQUE INDEX "categories_user_active_name_key" ON "categories"("user_id", "type", "name")
  WHERE "user_id" IS NOT NULL AND "is_active";
