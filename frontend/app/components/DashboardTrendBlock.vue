<script setup lang="ts">
/**
 * Dashboard「月收支趨勢圖」區塊（B，#114、D-A-005、US-14、FR-21）。
 * 最近 6 個完整月（不含本月）的收入、支出：上面長條圖，下面附各月金額表格（看得到確切數字，也方便無障礙）。
 * 數字都來自 GET /dashboard/trend?months=6（C，#109、#124）；轉帳、繳卡費、未來日期的交易由後端排除。
 * 自己載資料：趨勢 API 出錯時只影響這個區塊，不會讓整個 Dashboard 顯示錯誤。
 */
import { formatMoney, toCents } from '~/lib/money'
import type { DashboardTrend } from '~/types/api'

const MONTHS = 6
const api = useApi()
const layout = useDashboardLayout()
const { data, loading, error, reload } = useResource(() => api.get<DashboardTrend>('/dashboard/trend', { months: MONTHS }))

const months = computed(() => data.value?.items ?? [])
// 每個月收入、支出都是 0 就當成還沒有資料，不畫空的圖
const hasRecords = computed(() => months.value.some((m) => toCents(m.incomeTotal) !== 0 || toCents(m.expenseTotal) !== 0))
const tableMonth = (m: string) => `${m.slice(0, 4)} 年 ${Number(m.slice(5))} 月`
</script>

<template>
  <section class="card p-5">
    <div :class="layout.editing.value ? 'pr-16' : ''">
      <h3 class="font-semibold">月收支趨勢</h3>
      <p class="text-xs text-slate-500">最近 {{ MONTHS }} 個完整月，不含本月</p>
    </div>

    <div v-if="loading && !data" class="mt-4 h-56 animate-pulse rounded-xl bg-slate-100 sm:h-64" aria-busy="true" />
    <div v-else-if="error" class="py-6 text-center">
      <p class="text-sm text-rose-700">趨勢圖載入失敗：{{ error }}</p>
      <AppButton class="mt-3" size="sm" variant="secondary" @click="reload">重試</AppButton>
    </div>
    <p v-else-if="!hasRecords" class="py-6 text-center text-sm text-slate-500">最近 {{ MONTHS }} 個月還沒有收支資料</p>
    <template v-else>
      <ClientOnly>
        <TrendBarChart class="mt-4" :months="months" />
        <template #fallback><div class="mt-4 h-56 rounded-xl bg-slate-50 sm:h-64" /></template>
      </ClientOnly>

      <table class="mt-4 w-full text-sm">
        <thead>
          <tr class="border-b border-slate-200 text-xs text-slate-500">
            <th scope="col" class="py-2 text-left font-medium">月份</th>
            <th scope="col" class="py-2 text-right font-medium">收入</th>
            <th scope="col" class="py-2 text-right font-medium">支出</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr v-for="m in months" :key="m.month">
            <th scope="row" class="py-2 text-left font-normal text-slate-600">{{ tableMonth(m.month) }}</th>
            <td class="num py-2 text-right font-semibold text-emerald-700">{{ formatMoney(m.incomeTotal) }}</td>
            <td class="num py-2 text-right font-semibold text-rose-600">{{ formatMoney(m.expenseTotal) }}</td>
          </tr>
        </tbody>
      </table>
      <p class="mt-2 text-xs text-slate-400">轉帳、繳卡費不算收支；未來日期的交易不算</p>
    </template>
  </section>
</template>
