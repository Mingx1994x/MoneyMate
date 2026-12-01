import { expect, test } from '@playwright/test'
import { E2E_DASHBOARD, login } from './helpers'

// Dashboard 驗算（AC-22），用 D 的 e2e-dashboard（docs/e2e-fixtures.md）：
// 銀行 260,000、信用卡 −20,000、房貸未償 1,000,000；本月收入 50,000、支出 110,000（含房租帳單 80,000）。
// 交易和帳單都在 seed 當月的 1 號，所以 seed 和測試要在同一個月跑（CI 每次都重新 seed）。
// 14 天內到期的帳單、貸款的下次繳款日會隨今天變，不檢查（README「寫測試的規則」）。
test('AC-22：Dashboard 的收支、帳戶合計、淨資產、貸款、目標進度與已儲存資料一致', async ({ page }) => {
  await login(page, E2E_DASHBOARD)
  await expect(page).toHaveURL(/\/$/)

  const card = (heading: string) => page.locator('section', { has: page.getByRole('heading', { name: heading, exact: true }) })

  // 第一屏：沒有逾期、沒有資金缺口，所以下一步是目標的下一站（240,000 ÷ 12,000,000 = 2%）
  await expect(page.getByText('再存 760,000 元就到第 2 站', { exact: true })).toBeVisible()
  await expect(page.getByText('目標進度 2%（24 萬 / 1,200 萬）')).toBeVisible()
  await expect(page.getByText('✓ 今天沒有要處理的帳單')).toBeVisible()
  await expect(page.getByText('✓ 14 天內的帳單付得出來')).toBeVisible()
  // 可用現金只算現金和銀行：銀行 300,000 + 50,000 − 80,000 − 10,000 = 260,000
  await expect(page.getByText('可用現金（現金＋銀行）NT$260,000；不含投資與信用卡')).toBeVisible()

  // 報表：收支不含繳卡費轉帳 10,000；儲蓄率 (50,000 − 110,000) ÷ 50,000 = −120%
  const summary = card('當月收支')
  await expect(summary).toContainText(/收入\s*NT\$50,000/)
  await expect(summary).toContainText(/支出\s*NT\$110,000/)
  await expect(summary).toContainText(/儲蓄率\s*-120%/)

  // 帳戶合計 = 銀行 260,000 + 信用卡 −20,000；淨資產再扣房貸 1,000,000。
  // 金額前面接著標題一起比對，正負號錯了才會失敗（只比 'NT$240,000' 的話，'-NT$240,000' 也會通過）
  await expect(card('帳戶合計')).toContainText(/帳戶合計\s*NT\$240,000/)
  await expect(card('淨資產')).toContainText(/淨資產\s*-NT\$760,000/)
  await expect(card('貸款')).toContainText(/未償餘額合計（1 筆還款中）\s*NT\$1,000,000/)
})
