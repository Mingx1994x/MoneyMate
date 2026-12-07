import { expect, test } from '@playwright/test'
import { E2E_NEW, login, registerNewUser } from './helpers'

// 登入保護（PRD 第七節、20.2 Nuxt 骨架）與問卷（AC-15）

test('沒登入時導去登入頁', async ({ page }) => {
  await page.goto('/goal')
  await expect(page).toHaveURL(/\/login$/)
})

// e2e-new 只讀不改：只看會被導去哪裡，不送出問卷
test('AC-15：還沒做問卷的帳號，登入後和開其他頁面都被導去問卷', async ({ page }) => {
  await login(page, E2E_NEW)
  await expect(page).toHaveURL(/\/onboarding$/)
  await expect(page.getByRole('heading', { name: '財富自由後，每月想花多少？' })).toBeVisible()

  for (const path of ['/', '/goal', '/accounts']) {
    await page.goto(path)
    await expect(page).toHaveURL(/\/onboarding$/)
  }
})

// 要送出問卷，所以註冊新帳號
test('AC-15：Q2 跳過時不建立帳戶；做完問卷不能再進問卷頁', async ({ page }) => {
  await registerNewUser(page)
  await page.getByRole('button', { name: '下一題' }).click()
  await page.getByRole('button', { name: '跳過' }).click()

  // 存款 0：第 1 站（10 萬）還沒到
  await expect(page.getByText('1,200 萬', { exact: true })).toBeVisible()
  await expect(page.getByText('再存 NT$100,000 就到第 1 站（緊急預備金）！')).toBeVisible()

  await page.getByRole('button', { name: '開始記帳' }).click()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.getByText('再存 100,000 元就到第 1 站', { exact: true })).toBeVisible()
  // 沒有建立「現有存款」：第一屏 ② 沒有現金或銀行帳戶，不計算缺口（AC-20）
  await expect(page.getByText('新增現金或銀行帳戶後，就能幫你檢查')).toBeVisible()

  await page.goto('/onboarding')
  await expect(page).toHaveURL(/\/$/)
})
