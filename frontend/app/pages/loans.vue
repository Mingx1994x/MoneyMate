<script setup lang="ts">
/**
 * 貸款頁（B）— PRD §17、§15.8
 * 未償餘額、每月還款、繳款日、「餘額最後更新：X 天前」（超過 45 天提醒）。
 * 還款不會自動扣未償餘額，請使用者每月手動更新。
 * 已結清的貸款不算進任何金額（D-E-003）：餘額顯示「已結清」，也不提醒更新餘額。
 */
import { errorText } from '~/lib/api-error'
import { daysSince, formatDate } from '~/lib/date'
import { formatMoney } from '~/lib/money'
import type { DashboardSummary, ListResponse, Loan } from '~/types/api'
import { LOAN_TYPE_LABEL } from '~/utils/labels'

const api = useApi()
const toast = useToast()
const { confirm } = useConfirm()
const { bump } = useDataVersion()

const loans = useResource(() => api.get<ListResponse<Loan>>('/loans').then((r) => r.items))
const summary = useResource(() => api.get<DashboardSummary>('/dashboard/summary'))
const sorted = computed(() => [...(loans.data.value ?? [])].sort((a, b) => (a.status === b.status ? 0 : a.status === 'active' ? -1 : 1)))

const editing = ref<Loan | 'new' | null>(null)
const formOpen = computed({ get: () => editing.value !== null, set: (v) => !v && (editing.value = null) })

const staleDays = (l: Loan) => daysSince(l.balanceUpdatedAt)
/** 卡片下面的四格：每月還款、每月幾號繳、結清日、年利率（沒填顯示 —） */
const facts = (l: Loan) => [
  { label: '每月還款', value: formatMoney(l.monthlyPayment) },
  { label: '每月幾號繳', value: String(l.paymentDay) },
  { label: '結清日', value: formatDate(l.endDate) },
  { label: '年利率', value: l.interestRate === null ? '—' : `${l.interestRate}%` },
]

async function remove(l: Loan) {
  const ok = await confirm({ title: `刪除「${l.name}」？`, message: '只會刪除貸款資料，不會刪除相關的帳單或已記的還款支出。', confirmText: '刪除', danger: true })
  if (!ok) return
  try {
    await api.del(`/loans/${l.id}`)
    toast.success('已刪除')
    bump()
  } catch (e) {
    toast.error(errorText(e))
  }
}
</script>

<template>
  <div>
    <PageHeader title="貸款" description="記錄貸款餘額與每月還款，Dashboard 會提醒近期的繳款日。">
      <template #actions>
        <AppButton @click="editing = 'new'">＋ 新增貸款</AppButton>
      </template>
    </PageHeader>

    <div class="mb-5 grid gap-3 sm:grid-cols-2">
      <div class="card p-5">
        <p class="text-sm font-bold text-ink-soft">還款中的未償餘額合計</p>
        <p class="mt-1 font-pixel text-4xl leading-tight">{{ summary.data.value?.loans ? formatMoney(summary.data.value.loans.outstandingTotal) : '…' }}</p>
      </div>
      <div class="card card-dark flex items-center gap-4 p-5 text-sm">
        <PixelIcon name="hourglass" :size="28" />
        <div>
          <p class="font-black">還款不會自動扣未償餘額</p>
          <p class="mt-1 text-on-dark-soft">每月還款請用「快速記帳」記成「貸款還款」支出；貸款餘額請每月手動更新一次。</p>
        </div>
      </div>
    </div>

    <StateView
      :loading="loans.loading.value"
      :error="loans.error.value"
      :has-data="!!loans.data.value"
      :empty="sorted.length === 0"
      empty-title="還沒有貸款紀錄"
      empty-text="有房貸、車貸、信貸或學貸的話可以記在這裡"
      @retry="loans.reload"
    >
      <template #empty-action><AppButton variant="secondary" @click="editing = 'new'">新增貸款</AppButton></template>
      <div class="grid gap-3 lg:grid-cols-2">
        <!-- 貸款卡片（設計稿 Loans / Desktop 的 Loan Card）。@container：卡片內容寬 576px 以上時下面四格排一排（四格的像素數字約要 532px），窄的時候（手機、桌面兩張並排）排成 2×2 -->
        <article v-for="l in sorted" :key="l.id" class="@container card p-5 sm:p-6" :class="{ 'opacity-60': l.status === 'closed' }">
          <div class="flex items-start gap-3.5">
            <span class="flex h-14 w-14 shrink-0 items-center justify-center border-[3px] border-forest-deep bg-mint" aria-hidden="true">
              <PixelIcon name="bank" :size="27" accent="#b9861f" class="text-ink" />
            </span>
            <div class="min-w-0 flex-1">
              <h2 class="truncate text-xl font-black text-ink">{{ l.name }}</h2>
              <div class="mt-1 flex flex-wrap gap-2 text-xs font-black">
                <span class="bg-forest-deep px-2 py-0.5 text-coin">{{ LOAN_TYPE_LABEL[l.loanType] }}</span>
                <span class="px-2 py-0.5" :class="l.status === 'active' ? 'bg-moss text-paper' : 'bg-dash text-ink-soft'">{{ l.status === 'active' ? '還款中' : '已結清' }}</span>
              </div>
              <p v-if="l.note" class="mt-1 truncate text-xs text-ink-mute">{{ l.note }}</p>
            </div>
            <div class="flex shrink-0 gap-3 text-[15px] font-bold">
              <button type="button" class="text-moss hover:underline" @click="editing = l">編輯</button>
              <button type="button" class="text-tomato hover:underline" @click="remove(l)">刪除</button>
            </div>
          </div>

          <!-- 未償餘額。「餘額最後更新：X 天前」一直顯示，超過 45 天變成紅底提醒（PRD §17）。
               已結清的餘額不算進任何金額，顯示「已結清」；編輯表單才顯示資料庫裡的真實餘額（D-E-003） -->
          <div class="mt-4 flex flex-wrap items-end justify-between gap-3 px-4 py-4" :class="l.status === 'closed' ? 'bg-slate-100' : 'bg-coin-soft'">
            <div class="min-w-0">
              <p class="text-sm font-bold text-ink-soft">未償餘額</p>
              <p v-if="l.status === 'closed'" class="mt-1 text-2xl font-black text-slate-500">已結清</p>
              <template v-else>
                <p class="mt-1 font-pixel text-4xl leading-none wrap-anywhere sm:text-5xl">{{ formatMoney(l.outstandingBalance) }}</p>
                <p class="mt-2 inline-block text-xs font-black" :class="staleDays(l) > 45 ? 'bg-tomato px-2 py-0.5 text-paper' : 'text-ink-soft'">
                  餘額最後更新：{{ staleDays(l) === 0 ? '今天' : `${staleDays(l)} 天前` }}<template v-if="staleDays(l) > 45"> · 該更新一下了</template>
                </p>
              </template>
            </div>
            <AppButton v-if="l.status === 'active'" variant="secondary" @click="editing = l">更新餘額</AppButton>
          </div>

          <dl class="mt-4 grid grid-cols-2 gap-2 sm:gap-3 @xl:grid-cols-4">
            <div v-for="f in facts(l)" :key="f.label" class="min-w-0 border-2 border-dash px-3 py-2.5">
              <dt class="text-[13px] font-bold text-ink-mute">{{ f.label }}</dt>
              <dd class="mt-1 font-pixel text-2xl leading-none wrap-anywhere">{{ f.value }}</dd>
            </div>
          </dl>
        </article>
      </div>
    </StateView>

    <AppModal v-model:open="formOpen" :title="editing === 'new' ? '新增貸款' : '編輯貸款'" wide>
      <LoanForm v-if="editing" :key="editing === 'new' ? 'new' : editing.id" :initial="editing === 'new' ? null : editing" @saved="editing = null" @cancel="editing = null" />
    </AppModal>
  </div>
</template>
