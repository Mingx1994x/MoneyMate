import { expect, test, type Page } from '@playwright/test'
import { registerNewUser } from './helpers'

// 主流程（PRD 20.2）：註冊 → 問卷 → Dashboard。
// 註冊本身也要測，所以每次註冊新帳號，不用 D 的固定帳號（e2e-new 只讀不改）。
test('主流程：註冊 → 問卷 → Dashboard', async ({ page }) => {
  await registerNewUser(page)

  // Q1 用預選的 4 萬；Q2 選 10 萬（建立 100,000 的「現有存款」帳戶，D-D-004）
  await page.getByRole('button', { name: '下一題' }).click()
  await page.getByRole('button', { name: '10 萬', exact: true }).click()
  await page.getByRole('button', { name: '看我的目標' }).click()

  // 結果頁（PRD 第四節「看到目標金額與第一站進度」）：4 萬 × 300 = 1,200 萬；
  // 里程碑（15.4）是 10 萬、100 萬、600 萬、1,200 萬，存款 10 萬剛好達成第 1 站，下一站是第 2 站
  await expect(page.getByText('1,200 萬', { exact: true })).toBeVisible()
  await expect(page.getByText('再存 NT$900,000 就到第 2 站（第一桶金）！')).toBeVisible()

  await page.getByRole('button', { name: '開始記帳' }).click()
  await expect(page).toHaveURL(/\/$/)
  await expectFirstScreen(page)

  // 重新整理後仍在 Dashboard、沒被導回問卷：登入狀態與問卷結果都有保存（W2 最小流程 ⑤）
  await page.reload()
  await expect(page).toHaveURL(/\/$/)
  await expectFirstScreen(page)
})

// Dashboard 第一屏（PRD 第三節的 3 個問題、15.5）。這個帳號只有「現有存款」10 萬，沒有帳單
async function expectFirstScreen(page: Page) {
  // ③ 一句下一步：目標進度 100,000 ÷ 12,000,000 = 0.8%，下一站是第 2 站
  await expect(page.getByText('現在只需要做這一件事')).toBeVisible()
  await expect(page.getByText('再存 900,000 元就到第 2 站', { exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: '看目標進度' })).toBeVisible()
  await expect(page.getByText('目標進度 0.8%（10 萬 / 1,200 萬）')).toBeVisible()

  // ① 今天沒有帳單要處理
  await expect(page.getByRole('heading', { name: '今天有什麼帳單要處理？' })).toBeVisible()
  // 只比對有意義的文字：前面的 ✓、圖示這類裝飾不比，改樣式時才不會誤報
  await expect(page.getByText('今天沒有要處理的帳單')).toBeVisible()

  // ② 有「現有存款」這個銀行帳戶才會算缺口（AC-15：Q2 > 0 時建立銀行帳戶），可用現金就是那 10 萬
  await expect(page.getByRole('heading', { name: '這個月的錢夠不夠用？' })).toBeVisible()
  await expect(page.getByText('14 天內的帳單付得出來')).toBeVisible()
  // 標題和金額可能在同一行或分開兩行，限定在這張卡片、用 \s* 接起來比對
  const cashCard = page.locator('section', { has: page.getByRole('heading', { name: '這個月的錢夠不夠用？', exact: true }) })
  await expect(cashCard).toContainText(/可用現金（現金＋銀行）\s*NT\$100,000/)
}
