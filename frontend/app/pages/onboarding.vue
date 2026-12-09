<script setup lang="ts">
/**
 * 30 秒財富自由問卷 —— A 負責。PRD §12、FR-04、AC-15
 * Q1 每月想花多少（預選 4 萬）；Q2 現在大概有多少存款（可跳過）。
 * Q2 > 0 時後端建立一般的銀行帳戶「現有存款」；0 或跳過不建立（D-D-004）。
 */
import { ApiError, errorText } from '~/lib/api-error'
import { formatAmount, formatMoney, splitWan } from '~/lib/money'
import type { GoalProgress } from '~/types/api'

definePageMeta({ layout: 'auth' })

const api = useApi()
const toast = useToast()
const { me, logout } = useAuth()

const step = ref<1 | 2 | 3>(1)
const spending = ref<number | 'custom'>(40000)
const spendingCustom = ref('')
const assets = ref<number | 'custom' | null>(null)
const assetsCustom = ref('')
const error = ref<string | null>(null)
const saving = ref(false)
const result = ref<GoalProgress | null>(null)

const Q1 = [30000, 40000, 50000, 80000]
const Q2 = [0, 100000, 500000, 1000000]

// 換了選項、改了輸入或切換題目，就清掉上一次的錯誤訊息（Q1、Q2 共用同一個 error）
watch([spending, spendingCustom, assets, assetsCustom, step], () => {
  error.value = null
})

function q1Value(): number | null {
  const v = spending.value === 'custom' ? Number(spendingCustom.value) : spending.value
  return Number.isInteger(v) && v >= 1000 && v <= 333000 ? v : null
}
function next() {
  error.value = null
  if (q1Value() === null) return (error.value = '請輸入 1,000–333,000 之間的整數')
  step.value = 2
}

async function submit(skip = false) {
  error.value = null
  let currentAssets: number | undefined
  if (!skip) {
    if (assets.value === null) return (error.value = '請選一個，或按「跳過」')
    if (assets.value === 'custom') {
      // 自己填至少 1 元：空白會被 Number() 當成 0，沒有存款的人請選「0」或按「跳過」
      const v = Number(assetsCustom.value)
      if (v === 0) return (error.value = '請輸入金額；沒有存款可以選「0」或按「跳過」')
      if (!Number.isInteger(v) || v < 1 || v > 100_000_000) return (error.value = '請輸入 1–100,000,000 之間的整數')
      currentAssets = v
    } else {
      currentAssets = assets.value
    }
  }
  saving.value = true
  try {
    result.value = await api.post<GoalProgress>('/onboarding', { monthlySpending: q1Value(), currentAssets })
    if (me.value) me.value = { ...me.value, hasCompletedOnboarding: true }
    step.value = 3
  } catch (e) {
    // 已經完成過問卷（例如另一個分頁先送出了）：這次的答案不會生效，直接回首頁。
    // 先把 hasCompletedOnboarding 改成 true，middleware 才不會再導回問卷頁。
    if (e instanceof ApiError && e.code === 'ONBOARDING_ALREADY_DONE') {
      if (me.value) me.value = { ...me.value, hasCompletedOnboarding: true }
      toast.info('你已經完成過問卷了，已幫你回到首頁')
      return navigateTo('/')
    }
    error.value = errorText(e)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div>
    <div class="drop-shadow-[8px_8px_0_rgba(12,42,28,0.22)]">
      <div class="card p-6 sm:p-8">
        <div class="mb-6 flex gap-1" aria-hidden="true">
          <div v-for="i in 3" :key="i" class="h-3 flex-1" :class="i <= step ? 'bg-moss' : 'bg-dash'" />
        </div>

        <template v-if="step === 1">
          <p class="text-sm font-black text-moss">問題 1 / 2</p>
          <h1 class="mt-2 text-[26px] leading-snug font-black sm:text-[28px]">財富自由後，每月想花多少？</h1>
          <p class="mt-2 text-sm font-medium text-ink-soft">請選一個最接近心裡預期的金額</p>
          <div class="mt-6 grid grid-cols-2 gap-3">
            <button v-for="v in Q1" :key="v" class="chip py-4" :class="spending === v ? 'chip-on' : 'chip-off'" @click="spending = v">
              <span v-if="spending === v" class="text-[10px]" aria-hidden="true">▶</span>
              <span class="font-pixel text-5xl leading-none font-normal">{{ v / 10000 }}</span> <span class="text-lg">萬</span>
            </button>
            <button class="chip col-span-2 py-3 text-base" :class="spending === 'custom' ? 'chip-on' : 'chip-off'" @click="spending = 'custom'">自己填</button>
          </div>
          <div v-if="spending === 'custom'" class="mt-3"><MoneyInput v-model="spendingCustom" placeholder="1,000–333,000" /></div>
          <p v-if="error" class="mt-3 text-sm font-bold text-tomato">{{ error }}</p>
          <AppButton class="mt-6" block size="lg" @click="next">下一題</AppButton>
        </template>

        <template v-else-if="step === 2">
          <p class="text-sm font-black text-moss">問題 2 / 2</p>
          <h1 class="mt-2 text-[26px] leading-snug font-black sm:text-[28px]">現在大概有多少存款？</h1>
          <p class="mt-2 text-sm font-medium text-ink-soft">請選一個最接近目前存款的金額</p>
          <div class="mt-6 grid grid-cols-2 gap-3">
            <button v-for="v in Q2" :key="v" class="chip py-4" :class="assets === v ? 'chip-on' : 'chip-off'" @click="assets = v">
              <span v-if="assets === v" class="text-[10px]" aria-hidden="true">▶</span>
              <span class="font-pixel text-5xl leading-none font-normal">{{ v === 0 ? '0' : v / 10000 }}</span> <span v-if="v !== 0" class="text-lg">萬</span>
            </button>
            <button class="chip col-span-2 py-3 text-base" :class="assets === 'custom' ? 'chip-on' : 'chip-off'" @click="assets = 'custom'">自己填</button>
          </div>
          <div v-if="assets === 'custom'" class="mt-3"><MoneyInput v-model="assetsCustom" placeholder="1–100,000,000" /></div>
          <p v-if="error" class="mt-3 text-sm font-bold text-tomato">{{ error }}</p>
          <div class="mt-6 flex gap-2">
            <AppButton block size="lg" :loading="saving" @click="submit()">看我的目標</AppButton>
            <AppButton variant="secondary" size="lg" :disabled="saving" @click="submit(true)">跳過</AppButton>
          </div>
          <button class="mt-4 w-full text-center text-sm font-bold text-ink-soft disabled:opacity-50" :disabled="saving" @click="step = 1">← 上一題</button>
        </template>

        <template v-else-if="result">
          <h1 class="text-[26px] font-black sm:text-[28px]">目標算好了</h1>
          <div class="card card-dark mt-4 p-5">
            <p class="text-sm font-bold text-on-dark-soft">你的財富自由目標</p>
            <p class="mt-2 flex items-end gap-2 text-coin"><span class="font-pixel text-6xl leading-[0.85]">{{ splitWan(result.targetAmount).num }}</span> <span class="text-2xl font-black">{{ splitWan(result.targetAmount).unit }}</span></p>
            <p class="mt-2 text-xs text-on-dark-soft">每月花費 × 300（4% 提領率）</p>
          </div>

          <ol class="card mt-4 space-y-2.5 p-4">
            <li v-for="m in result.milestones" :key="m.index" class="flex items-center gap-3">
              <span
                class="flex h-8 w-8 shrink-0 items-center justify-center border-2 font-pixel text-xl"
                :class="m.reached ? 'border-forest-deep bg-moss text-paper' : result.nextMilestone?.index === m.index ? 'border-forest-deep bg-coin text-ink' : 'border-dash bg-[#e6ece7] text-ink-mute'"
                aria-hidden="true"
              >{{ m.index }}</span>
              <span class="flex-1 font-black" :class="m.reached || result.nextMilestone?.index === m.index ? 'text-ink' : 'text-ink-mute'">{{ m.label }}</span>
              <span class="font-pixel text-2xl leading-none" :class="m.reached || result.nextMilestone?.index === m.index ? 'text-ink' : 'text-ink-mute'">{{ formatAmount(m.amount) }}</span>
            </li>
          </ol>

          <div class="mt-4 border-[3px] border-coin-deep bg-coin-soft px-4 py-3.5">
            <p class="font-black">
              <template v-if="result.nextMilestone">再存 {{ formatMoney(result.nextMilestone.remaining) }} 就到第 {{ result.nextMilestone.index }} 站（{{ result.nextMilestone.label }}）！</template>
              <template v-else>你已經達成目標了！</template>
            </p>
          </div>
          <p class="mt-3 text-xs leading-relaxed text-ink-mute">目標＝每月花費 × 300，之後可以在「目標」調整。本結果為估算，非投資建議。</p>
          <NuxtLink to="/"><AppButton class="mt-5" block size="lg">開始記帳</AppButton></NuxtLink>
        </template>
      </div>
    </div>
    <button class="mt-5 w-full text-center text-sm font-bold text-ink-mute hover:text-ink" @click="logout">登出</button>
  </div>
</template>
