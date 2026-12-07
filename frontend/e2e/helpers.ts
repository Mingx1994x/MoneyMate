import { expect, type Page } from '@playwright/test'

// 跟後端 seed:e2e 用同一個值（docs/e2e-fixtures.md）；CI 由 playwright job 設定
export const password = process.env.E2E_PASSWORD ?? ''
if (password.length < 8) throw new Error('請設定 E2E_PASSWORD（8 字元以上，跟後端 seed:e2e 同一個）')

/** D 的固定帳號（docs/e2e-fixtures.md），只讀不改 */
export const E2E_NEW = 'e2e-new@moneymate.test'
export const E2E_DASHBOARD = 'e2e-dashboard@moneymate.test'
export const E2E_GOAL = 'e2e-goal@moneymate.test'

/** 註冊新帳號（要測新增、修改時用），註冊完會在問卷頁 */
export async function registerNewUser(page: Page) {
  await page.goto('/register')
  await page.getByLabel('Email').fill(`e2e-${Date.now()}@moneymate.test`)
  await page.getByLabel('密碼').fill(password)
  await page.getByRole('button', { name: '註冊' }).click()
  await expect(page).toHaveURL(/\/onboarding$/)
}

/** 用固定帳號登入；登入後去哪一頁由呼叫的測試檢查 */
export async function login(page: Page, email: string) {
  await page.goto('/login')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('密碼').fill(password)
  await page.getByRole('button', { name: '登入', exact: true }).click()
}
