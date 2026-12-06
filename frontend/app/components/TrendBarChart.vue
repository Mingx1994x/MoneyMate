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

// 畫布讀不到 Tailwind 的 class，顏色、字型直接寫 main.css @theme 的值（對照設計稿 Dashboard 的趨勢圖）：
// 收入 moss、支出 tomato（跟月收支、表格的金額同色），長條頂端各有一條亮色（sprout、淺紅）；
// 格線 dash，刻度 ink-soft，月份 ink-mute、最近一個月 ink；提示框深綠底金框。圖例畫在 DashboardTrendBlock 的標題列
const INCOME_COLOR = '#2f7a4a'
const INCOME_CAP = '#8bd48f'
const EXPENSE_COLOR = '#d23b2e'
const EXPENSE_CAP = '#f08a7e'
const CAP_WIDTH = { top: 6, right: 0, bottom: 0, left: 0 }
const GRID_COLOR = '#c9d9c3'
const TEXT_COLOR = '#4d6457'
const MUTE_COLOR = '#8a9a8f'
const FOREST_DEEP = '#0c2a1c'
const COIN = '#f2c230'
const PIXEL_FONT = "'Jersey 15', 'Noto Sans TC', ui-monospace, monospace"
const SANS_FONT = "'Noto Sans TC', system-ui, sans-serif"

const monthLabel = (m: string) => `${Number(m.slice(5))}月`
const toNumber = (v: string) => toCents(v) / 100

const chartData = computed<ChartData<'bar'>>(() => ({
  labels: props.months.map((m) => monthLabel(m.month)),
  datasets: [
    { label: '收入', data: props.months.map((m) => toNumber(m.incomeTotal)), backgroundColor: INCOME_COLOR, borderColor: INCOME_CAP, borderWidth: CAP_WIDTH },
    { label: '支出', data: props.months.map((m) => toNumber(m.expenseTotal)), backgroundColor: EXPENSE_COLOR, borderColor: EXPENSE_CAP, borderWidth: CAP_WIDTH },
  ],
}))

const chartOptions = computed<ChartOptions<'bar'>>(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: FOREST_DEEP,
      borderColor: COIN,
      borderWidth: 2,
      cornerRadius: 0,
      titleColor: COIN,
      titleFont: { family: SANS_FONT, weight: 'bold' },
      bodyFont: { family: SANS_FONT },
      boxPadding: 4,
      callbacks: { label: (ctx) => `${ctx.dataset.label}：${formatMoney(ctx.parsed.y ?? 0)}` },
    },
  },
  scales: {
    x: {
      grid: { display: false },
      border: { color: FOREST_DEEP, width: 3 },
      ticks: {
        color: (ctx) => (ctx.index === props.months.length - 1 ? FOREST_DEEP : MUTE_COLOR),
        font: { family: SANS_FONT, size: 13, weight: 'bold' },
      },
    },
    y: {
      beginAtZero: true,
      grid: { color: GRID_COLOR, lineWidth: 2 },
      border: { display: false },
      ticks: { color: TEXT_COLOR, font: { family: PIXEL_FONT, size: 16 }, callback: (v) => formatWan(Number(v)) },
    },
  },
}))
</script>

<template>
  <div class="h-56 sm:h-64">
    <Bar :data="chartData" :options="chartOptions" aria-label="最近幾個月的收入與支出長條圖" role="img" />
  </div>
</template>
