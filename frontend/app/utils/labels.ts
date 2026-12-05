import type { AccountType, LoanType, Recurrence, TransactionType } from '~/types/api'
import type { PixelIconName } from '~/utils/pixel-sprites'

export const ACCOUNT_TYPE_LABEL: Record<AccountType, string> = {
  cash: '現金',
  bank: '銀行',
  investment: '投資',
  credit_card: '信用卡',
}

/** 帳戶類型的像素圖示（<PixelIcon :name>），帳戶頁的卡片和新增帳戶表單共用 */
export const ACCOUNT_TYPE_ICON: Record<AccountType, PixelIconName> = {
  cash: 'coin',
  bank: 'bank',
  investment: 'chart',
  credit_card: 'card',
}

export const TX_TYPE_LABEL: Record<TransactionType, string> = {
  income: '收入',
  expense: '支出',
  transfer: '轉帳',
}

export const RECURRENCE_LABEL: Record<Recurrence, string> = {
  none: '不重複',
  monthly: '每月',
  yearly: '每年',
}

export const LOAN_TYPE_LABEL: Record<LoanType, string> = {
  mortgage: '房貸',
  car: '車貸',
  personal: '信貸',
  student: '學貸',
  other: '其他',
}

/** 系統分類的像素圖示（<PixelIcon :name>）；查不到的分類（例如之後的自訂分類）由呼叫端給預設圖示 */
export const CATEGORY_ICON: Record<string, PixelIconName> = {
  salary: 'briefcase',
  investment_income: 'chart',
  other_income: 'gift',
  food: 'bowl',
  transport: 'car',
  living: 'basket',
  housing: 'home',
  loan_payment: 'bank',
  insurance: 'shield',
  tax: 'receipt',
  subscription: 'tv',
  other_expense: 'box',
}
