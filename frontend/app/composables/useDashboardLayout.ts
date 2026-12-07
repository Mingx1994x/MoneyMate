/**
 * Dashboard 自選顯示區塊（B，#117、D-A-008）。
 * - 存的是「隱藏的區塊」清單：空的就是全部顯示；之後新增的區塊不在清單裡，預設就會顯示
 * - 一句下一步、右下角「＋」固定顯示，不在這裡
 * - 報表區塊至少留一個顯示（後端也會擋，回 DASHBOARD_REPORT_REQUIRED）
 * - 設定存在後端：GET／PUT /dashboard/layout（E，#128）。讀取失敗就當成全部顯示，不擋 Dashboard
 */
import type { DashboardBlock, DashboardLayout, UpdateDashboardLayoutBody } from '~/types/api'

export type DashboardBlockGroup = 'first' | 'report'

export interface DashboardBlockDef {
  /** 區塊代碼，跟後端的 DashboardBlock 一致（openapi.json 產生的型別） */
  code: DashboardBlock
  label: string
  group: DashboardBlockGroup
  /** 這個區塊目前有沒有畫在 Dashboard 上（A 的第一屏、趨勢圖還沒接上） */
  ready: boolean
}

export const DASHBOARD_BLOCKS: DashboardBlockDef[] = [
  { code: 'today-bills', label: '今天有什麼帳單要處理？', group: 'first', ready: true },
  { code: 'cash-gap', label: '這個月的錢夠不夠用？', group: 'first', ready: true },
  { code: 'monthly-summary', label: '本月收支', group: 'report', ready: true },
  { code: 'accounts-total', label: '帳戶合計', group: 'report', ready: true },
  { code: 'net-worth', label: '淨資產', group: 'report', ready: true },
  { code: 'upcoming-bills', label: '14 天內與逾期帳單', group: 'report', ready: true },
  { code: 'loans', label: '貸款', group: 'report', ready: true },
  { code: 'trend', label: '月收支趨勢圖', group: 'report', ready: true },
]

export function useDashboardLayout() {
  const api = useApi()
  // 這兩個 key 登出時會清掉（useAuth 的 USER_STATE_KEYS），改名要一起改
  const hidden = useState<DashboardBlock[]>('dashboard-hidden-blocks', () => [])
  const editing = useState('dashboard-layout-editing', () => false)

  const blocks = DASHBOARD_BLOCKS.filter((b) => b.ready)
  // 還沒畫在 Dashboard 上的區塊（ready: false）一律不顯示，template 先放好也不會出現
  const isVisible = (code: DashboardBlock) => blocks.some((b) => b.code === code) && !hidden.value.includes(code)
  const visibleReports = computed(() => blocks.filter((b) => b.group === 'report' && isVisible(b.code)))
  const hiddenBlocks = computed(() => blocks.filter((b) => !isVisible(b.code)))

  /** 報表區塊只剩這一個顯示時不能隱藏 */
  function canHide(code: DashboardBlock) {
    const def = blocks.find((b) => b.code === code)
    if (!def || !isVisible(code)) return false
    return def.group !== 'report' || visibleReports.value.length > 1
  }

  /** 先改畫面再存；存失敗就改回原本的設定，錯誤交給呼叫的地方顯示 */
  async function save(next: DashboardBlock[]): Promise<void> {
    const prev = hidden.value
    hidden.value = next
    try {
      const body: UpdateDashboardLayoutBody = { hiddenBlocks: next }
      const res = await api.put<DashboardLayout>('/dashboard/layout', body)
      // 用後端整理過的清單（去重、固定順序）
      hidden.value = res.hiddenBlocks
    } catch (e) {
      hidden.value = prev
      throw e
    }
  }

  /** 讀取失敗就當成全部顯示（不擋 Dashboard，也不顯示錯誤），下次進 Dashboard 會再讀 */
  async function load(): Promise<void> {
    try {
      const res = await api.get<DashboardLayout>('/dashboard/layout')
      hidden.value = res.hiddenBlocks
    } catch {
      hidden.value = []
    }
  }

  const hide = (code: DashboardBlock) => (canHide(code) ? save([...hidden.value, code]) : Promise.resolve())
  const show = (code: DashboardBlock) => save(hidden.value.filter((c) => c !== code))

  return { blocks, hidden, editing, isVisible, canHide, hiddenBlocks, hide, show, load }
}
