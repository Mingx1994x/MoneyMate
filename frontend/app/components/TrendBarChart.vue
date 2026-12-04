<script setup lang="ts">
/**
 * 月收支長條圖（B，#114、D-A-005）。只負責畫圖，資料由 DashboardTrendBlock 傳進來。
 * 套件：Chart.js v4 ＋ vue-chartjs v5，只註冊長條圖用到的元件，減少打包大小。
 * 收入綠、支出紅；金額是 API 給的字串，只轉成數字畫圖，不在前端計算（PRD §15）。
 */
import { BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Tooltip, type ChartData, type ChartOptions } from 'chart.js'
import { Bar } from 'vue-chartjs'
import { formatMoney, formatWan, toCents } from '~/lib/money'
import type { DashboardTrendMonth } from '~/types/api'

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend)

const props = defineProps<{ months: DashboardTrendMonth[] }>()

// 顏色對齊 Tailwind 的 emerald-500、rose-500（月收支區塊的收入也是綠色）
const INCOME_COLOR = '#10b981'
const EXPENSE_COLOR = '#f43f5e'

const monthLabel = (m: string) => `${Number(m.slice(5))}月`
const toNumber = (v: string) => toCents(v) / 100

const chartData = computed<ChartData<'bar'>>(() => ({
  labels: props.months.map((m) => monthLabel(m.month)),
  datasets: [
    { label: '收入', data: props.months.map((m) => toNumber(m.incomeTotal)), backgroundColor: INCOME_COLOR, borderRadius: 4 },
    { label: '支出', data: props.months.map((m) => toNumber(m.expenseTotal)), backgroundColor: EXPENSE_COLOR, borderRadius: 4 },
  ],
}))

const chartOptions: ChartOptions<'bar'> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: 'bottom', labels: { boxWidth: 12, boxHeight: 12 } },
    tooltip: { callbacks: { label: (ctx) => `${ctx.dataset.label}：${formatMoney(ctx.parsed.y ?? 0)}` } },
  },
  scales: {
    x: { grid: { display: false } },
    y: { beginAtZero: true, ticks: { callback: (v) => formatWan(Number(v)) } },
  },
}
</script>

<template>
  <div class="h-56 sm:h-64">
    <Bar :data="chartData" :options="chartOptions" aria-label="最近幾個月的收入與支出長條圖" role="img" />
  </div>
</template>
