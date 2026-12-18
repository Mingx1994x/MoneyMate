/**
 * API 資料格式。
 *
 * 型別從後端的 `backend/openapi.json` 產生（`npm run api:types` → `app/types/openapi.ts`，不要手動改那個檔案），
 * 這裡只是幫常用的型別取比較短的名字。後端改了 API 卻沒重新產生時，CI 會失敗；
 * 產生後頁面用錯欄位的地方，`npm run typecheck` 會直接報錯。
 *
 * 慣例：JSON 欄位 camelCase；金額是字串（"1234.00"）；日期 YYYY-MM-DD；時間戳 ISO 8601 UTC。
 */
import type { components } from './openapi'

type Schemas = components['schemas']

export type Money = string
export type DateString = string

// ---------- Auth ----------
export type Me = Schemas['MeDto']
export type AuthResponse = Schemas['AuthResponseDto']

// ---------- Accounts ----------
export type AccountType = Schemas['AccountType']
export type Account = Schemas['AccountResponseDto']
export type CreateAccountBody = Schemas['CreateAccountDto']
export type UpdateAccountBody = Schemas['UpdateAccountDto']

// ---------- Categories ----------
export type CategoryType = Schemas['CategoryType']
export type Category = Schemas['CategoryResponseDto']
export type CreateCategoryBody = Schemas['CreateCategoryDto']
export type UpdateCategoryBody = Schemas['UpdateCategoryDto']

// ---------- Transactions ----------
export type TransactionType = Schemas['TransactionType']
export type Transaction = Schemas['TransactionResponseDto']
export type TransactionBody = Schemas['CreateTransactionDto']

/** 不分頁的列表也包一層 items（後端的統一規則）：GET /accounts、/categories、/loans */
export interface ListResponse<T> {
  items: T[]
}

/** 分頁的列表：GET /transactions、/bills */
export interface Paginated<T> {
  items: T[]
  page: number
  pageSize: number
  total: number
}

// ---------- Goal ----------
export type Goal = Schemas['GoalDto']
export type UpdateGoalBody = Schemas['UpdateGoalDto']
export type Milestone = Schemas['MilestoneDto']
export type FireAgeStatus = Schemas['FireAgeStatus']
export type GoalProgress = Schemas['GoalProgressDto']

// ---------- Dashboard ----------
export type BillBrief = Schemas['DashboardBillBriefDto']
export type NextStep = Schemas['DashboardNextStepDto']
export type DashboardSection = Schemas['DashboardSection']
export type DashboardSummary = Schemas['DashboardSummaryResponseDto']
export type DashboardBlock = Schemas['DashboardBlock']
export type DashboardTrendMonth = Schemas['DashboardTrendMonthDto']
export type DashboardTrend = Schemas['DashboardTrendResponseDto']
export type DashboardLayout = Schemas['DashboardLayoutResponseDto']
export type UpdateDashboardLayoutBody = Schemas['UpdateDashboardLayoutDto']

// ---------- Errors ----------
/** 後端的錯誤代碼（docs/error-codes.md）。前端自己的代碼（NETWORK_ERROR）不在這裡面 */
export type ErrorCode = Schemas['ErrorCode']

export interface ApiErrorBody {
  statusCode: number
  /** 後端的 ErrorCode，或前端自己的 NETWORK_ERROR */
  code: string
  message: string
  details: unknown[]
  requestId: string
}

// ---------- Loans ----------
export type LoanType = Schemas['LoanType']
export type LoanStatus = Schemas['LoanStatus']
export type Loan = Schemas['LoanResponseDto']
export type CreateLoanBody = Schemas['CreateLoanDto']
export type UpdateLoanBody = Schemas['UpdateLoanDto']
export type LoanPaymentPreview = Schemas['LoanPaymentPreviewResponseDto']

// ---------- Bills ----------
export type Recurrence = Schemas['Recurrence']
export type BillStatus = Schemas['BillStatus']
export type Bill = Schemas['BillResponseDto']
export type CreateBillBody = Schemas['CreateBillDto']
export type UpdateBillBody = Schemas['UpdateBillDto']
export type PayBillResponse = Schemas['PayBillResponseDto']
export type StopRecurrenceResponse = Schemas['StopRecurrenceResponseDto']
