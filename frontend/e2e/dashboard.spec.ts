import { expect, test } from '@playwright/test'
import { E2E_DASHBOARD, login } from './helpers'

// Dashboard 驗算（AC-22），用 D 的 e2e-dashboard（docs/e2e-fixtures.md）：
// 銀行 260,000、信用卡 −20,000、房貸未償 1,000,000；本月收入 50,000、支出 110,000（含房租帳單 80,000）。
// 交易和帳單都在 seed 當月的 1 號，所以 seed 和測試要在同一個月跑（CI 每次都重新 seed）。
// 14 天內到期的帳單、貸款的下次繳款日會隨今天變，不檢查（README「寫測試的規則」）。

// 一句下一步以外的區塊都可以隱藏，設定存在後端、跟著帳號走（D-A-008）。
// 有人登入這個帳號把區塊藏起來時，失敗訊息只會寫「找不到元素」，所以可以隱藏的區塊都附上這句提示
const HIDDEN_HINT = '區塊不見時，先確認 e2e-dashboard 有沒有被隱藏區塊：在 backend/ 重新執行 npm run seed:e2e 會恢復成全部顯示'

test('AC-22：Dashboard 的收支、帳戶合計、淨資產、貸款、目標進度與已儲存資料一致', async ({ page }) => {
  await login(page, E2E_DASHBOARD)
  await expect(page).toHaveURL(/\/$/)

  const card = (heading: string) => page.locator('section', { has: page.getByRole('heading', { name: heading, exact: true }) })

  // 第一屏：沒有逾期、沒有資金缺口，所以下一步是目標的下一站（240,000 ÷ 12,000,000 = 2%）
  await expect(page.getByText('再存 760,000 元就到第 2 站', { exact: true })).toBeVisible()
  await expect(page.getByText('目標進度 2%（24 萬 / 1,200 萬）')).toBeVisible()
  // 只比對有意義的文字：前面的 ✓、圖示這類裝飾不比，改樣式時才不會誤報
  await expect(page.getByText('今天沒有要處理的帳單'), HIDDEN_HINT).toBeVisible()
  await expect(page.getByText('14 天內的帳單付得出來'), HIDDEN_HINT).toBeVisible()
  // 可用現金只算現金和銀行：銀行 300,000 + 50,000 − 80,000 − 10,000 = 260,000
  // 標題和金額可能在同一行或分開兩行，限定在這張卡片、用 \s* 接起來比對
  await expect(card('這個月的錢夠不夠用？'), HIDDEN_HINT).toContainText(/可用現金（現金＋銀行）\s*NT\$260,000/)

  // 報表：收支不含繳卡費轉帳 10,000；儲蓄率 (50,000 − 110,000) ÷ 50,000 = −120%
  // 收支的大數字可能只寫數字、不加 NT$，所以 NT$ 可有可無
  const summary = card('當月收支')
  await expect(summary, HIDDEN_HINT).toContainText(/收入\s*(NT\$)?50,000/)
  await expect(summary, HIDDEN_HINT).toContainText(/支出\s*(NT\$)?110,000/)
  await expect(summary, HIDDEN_HINT).toContainText(/儲蓄率\s*-120%/)

  // 帳戶合計 = 銀行 260,000 + 信用卡 −20,000；淨資產再扣房貸 1,000,000。
  // 金額前面接著標題一起比對，正負號錯了才會失敗（只比 'NT$240,000' 的話，'-NT$240,000' 也會通過）。
  // 這兩個數字可能各一張卡片，也可能放在同一張，所以在整個頁面內容裡找「標題＋金額」
  const content = page.getByRole('main')
  await expect(content, HIDDEN_HINT).toContainText(/帳戶合計\s*NT\$240,000/)
  await expect(content, HIDDEN_HINT).toContainText(/淨資產\s*-NT\$760,000/)
  await expect(card('貸款'), HIDDEN_HINT).toContainText(/未償餘額合計（1 筆還款中）\s*NT\$1,000,000/)
})
