import { expect, test } from '@playwright/test'
import { E2E_GOAL, login } from './helpers'

// 目標驗算（AC-16、AC-27），用 D 的 e2e-goal（docs/e2e-fixtures.md）：
// 每月 4 萬 → 目標 1,200 萬；銀行 300,000＋信用卡 −50,000 → 目前 250,000；沒有出生年。
// 這個帳號只讀不改：出生年選單選了就會自動儲存，不能碰。
test('AC-16、AC-27：目標進度、里程碑、缺出生年只問出生年', async ({ page }) => {
  await login(page, E2E_GOAL)
  await expect(page).toHaveURL(/\/$/)
  // Dashboard 第一屏的目標進度要跟目標頁一致（AC-22）
  await expect(page.getByText('再存 750,000 元就到第 2 站', { exact: true })).toBeVisible()
  await expect(page.getByText('目標進度 2.1%（25 萬 / 1,200 萬）')).toBeVisible()

  await page.goto('/goal')

  // AC-16：目前 250,000 → 2.1%；第 1 站已達成，第 2 站「再存 750,000」
  await expect(page.getByText('目前 NT$250,000')).toBeVisible()
  // 百分比前面可能有說明文字（例如「已完成 2.1%」），所以比對「以 2.1% 結尾」的那段文字；
  // 第一屏的「目標進度 2.1%（25 萬…）」結尾不是 %，不會被抓到
  await expect(page.getByText(/(^|\s)2\.1%$/)).toBeVisible()
  await expect(page.getByText('目標 1,200 萬')).toBeVisible()
  await expect(page.getByText('第 2 站：第一桶金')).toBeVisible()
  await expect(page.getByText('再存 NT$750,000')).toBeVisible()

  // 里程碑（15.4）：10 萬、100 萬、600 萬、1,200 萬；只有第 1 站打勾
  const milestones = page.locator('section', { has: page.getByRole('heading', { name: '里程碑' }) }).getByRole('listitem')
  await expect(milestones).toHaveCount(4)
  await expect(milestones.nth(0)).toContainText('✓')
  await expect(milestones.nth(0)).toContainText('緊急預備金')
  for (const i of [1, 2, 3]) await expect(milestones.nth(i)).not.toContainText('✓')

  // AC-27：沒有出生年時只問出生年（不問每月儲蓄），也不顯示年齡
  await expect(page.getByLabel('出生年（西元）')).toBeVisible()
  await expect(page.getByText('你現在每月大概能存多少？')).toHaveCount(0)
  await expect(page.getByText(/\d+ 歲/)).toHaveCount(0)
})
