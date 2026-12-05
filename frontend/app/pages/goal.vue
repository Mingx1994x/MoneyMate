<script setup lang="ts">
/**
 * 目標頁 —— A 負責。PRD §15.3、15.4、15.7、FR-26；AC-16、AC-17、AC-27
 * 目標金額、目前金額、還差多少、百分比、進度條、里程碑、財富自由年齡一行字、免責說明。
 * 數字全部來自 GET /goal/progress；「調整目標」先讀 GET /goal，再送 PATCH /goal。
 */
import { errorText, fieldErrors } from '~/lib/api-error'
import { formatAmount, formatMoney, formatWan, normalizeAmount, splitWan, toCents, validateAmount } from '~/lib/money'
import type { Goal, GoalProgress, UpdateGoalBody } from '~/types/api'

const api = useApi()
const toast = useToast()
const { bump } = useDataVersion()
const r = useResource(() => api.get<GoalProgress>('/goal/progress'))
const g = computed(() => r.data.value)

// 像素進度條：30 格，至少亮 1 格（原本的寬度最少 1%）
const PROGRESS_CELLS = 30
const filledCells = computed(() => Math.max(1, Math.round(((g.value?.percent ?? 0) / 100) * PROGRESS_CELLS)))
const isNext = (index: number) => g.value?.nextMilestone?.index === index
const isLast = (index: number) => index === g.value?.milestones.length

// 桌面的站間進度線（設計稿 Goal / Desktop 的里程碑）：每一站前面那一段，從上一站走到這一站走了幾成。
// 每段畫一樣長，表示「這一段走了幾成」，不是整體比例（整體看上面的進度條）。
// 「目前」標記只放在上一站已到、這一站還沒到的那段；還沒到第 1 站、全部達成時都不顯示
const segments = computed(() => {
  const ms = g.value?.milestones ?? []
  const current = toCents(g.value?.currentAmount)
  return ms.map((m, i) => {
    if (i === 0) return null
    const prev = ms[i - 1]!
    const from = toCents(prev.amount)
    const to = toCents(m.amount)
    const fill = to > from ? Math.min(1, Math.max(0, (current - from) / (to - from))) : 1
    return { fill, here: prev.reached && !m.reached }
  })
})
const hasMarker = computed(() => segments.value.some((seg) => seg?.here))

// 缺資料時只問那 1 題（15.7）
const birthYear = ref('')
const saving = ref('')
const askError = ref<string | null>(null)
const asking = ref(false)
async function answer(field: 'birthYear' | 'estMonthlySaving') {
  askError.value = null
  let body: UpdateGoalBody
  if (field === 'birthYear') {
    // 出生年用選單（BirthYearSelect），只選得到 1900 到台北的今年；選了才會呼叫（見下面的 watch）
    if (!birthYear.value) return
    body = { birthYear: Number(birthYear.value) }
  } else {
    // 第一次問只收 0 以上，手機才能跳數字鍵盤；入不敷出要填負數，從「調整目標」改
    const e = validateAmount(saving.value, { allowZero: true, label: '每月儲蓄' })
    if (e) return (askError.value = e)
    body = { estMonthlySaving: normalizeAmount(saving.value) }
  }
  asking.value = true
  try {
    await api.patch<Goal>('/goal', body)
    toast.success('已記住')
    bump()
  } catch (e) {
    // 後端欄位訊息是通用的「輸入的資料有誤」；出生年會被擋下來只剩手機時間不準、選到「晚於今年」的情況
    askError.value = field === 'birthYear' && fieldErrors(e).birthYear ? '出生年不能晚於今年' : errorText(e)
    // 自動儲存靠 watch，值有變才會送；失敗時清回「請選擇」，同一年才能再選一次重試（#121 review）。
    // 清成空字串也會觸發 watch，但 watch 只在有值時送出，不會多送一次
    if (field === 'birthYear') birthYear.value = ''
  } finally {
    asking.value = false
  }
}
// 出生年選好就直接儲存，不用再按送出；儲存中選單會停用，避免連續送出
watch(birthYear, (v) => {
  if (v) void answer('birthYear')
})

// 調整目標：打開時才讀 GET /goal，表單帶入目前的設定
const editing = ref<Goal | null>(null)
const formOpen = computed({ get: () => editing.value !== null, set: (v) => !v && (editing.value = null) })
const loadingGoal = ref(false)
async function openEdit() {
  loadingGoal.value = true
  try {
    editing.value = await api.get<Goal>('/goal')
  } catch (e) {
    toast.error(errorText(e))
  } finally {
    loadingGoal.value = false
  }
}
async function saveGoal(body: UpdateGoalBody) {
  await api.patch<Goal>('/goal', body)
  editing.value = null
  toast.success('目標已更新')
  bump()
}

// 財富自由年齡卡片可以從標題旁的按鈕收合；狀態記在這台瀏覽器，登出時清掉（useMemory）
const memory = useMemory()
const fireCollapsed = ref(memory.goalFireCollapsed())
function toggleFire() {
  fireCollapsed.value = !fireCollapsed.value
  memory.setGoalFireCollapsed(fireCollapsed.value)
}
</script>

<template>
  <div>
    <PageHeader title="財富自由目標">
      <template #title-extra>
        <AppButton
          v-if="g"
          variant="ghost"
          size="sm"
          class="border-2 border-dash"
          aria-controls="goal-fire-age"
          :aria-expanded="!fireCollapsed"
          @click="toggleFire"
        >
          <span class="text-[10px]" aria-hidden="true">{{ fireCollapsed ? '▼' : '▲' }}</span>
          {{ fireCollapsed ? '展開試算' : '收合試算' }}
        </AppButton>
      </template>
      <template #actions>
        <AppButton v-if="g" :loading="loadingGoal" @click="openEdit">調整目標</AppButton>
      </template>
    </PageHeader>
    <StateView :loading="r.loading.value" :error="r.error.value" :has-data="!!g" @retry="r.reload">
      <template v-if="g">
        <!-- 財富自由年齡（15.7）；收合時高度動畫到 0，inert 讓裡面的選單、按鈕不會被 Tab 到 -->
        <div
          id="goal-fire-age"
          class="grid transition-[grid-template-rows] duration-200 ease-out"
          :class="fireCollapsed ? 'grid-rows-[0fr]' : 'grid-rows-[1fr]'"
          :inert="fireCollapsed || undefined"
        >
          <div class="overflow-hidden">
            <section class="card card-dark mb-5 p-6 sm:p-7">
              <template v-if="g.fireAgeStatus === 'ok'">
                <p class="flex flex-wrap items-end gap-x-3 gap-y-1 text-lg font-black sm:text-xl">
                  照現在的速度，你可以在 <span class="font-pixel text-7xl leading-[0.8] text-coin">{{ g.fireAge }}</span> 歲財富自由
                </p>
              </template>
              <p v-else-if="g.fireAgeStatus === 'achieved'" class="text-xl font-black">你已經財富自由了 🎉</p>
              <p v-else-if="g.fireAgeStatus === 'unreachable'" class="text-xl font-black">以目前收支無法達成</p>
              <p v-else-if="g.fireAgeStatus === 'over_100'" class="text-xl font-black">以目前速度，100 歲前無法達成</p>
              <div v-else-if="g.fireAgeStatus === 'need_birth_year'">
                <label for="goal-ask-birth-year" class="block font-black">出生年（西元）</label>
                <div class="mt-3 max-w-40">
                  <BirthYearSelect id="goal-ask-birth-year" v-model="birthYear" :disabled="asking" />
                </div>
                <p class="mt-1.5 text-sm text-on-dark-soft">補上出生年，就能算出你幾歲財富自由</p>
              </div>
              <div v-else-if="g.fireAgeStatus === 'need_saving'">
                <p class="font-black">你現在每月大概能存多少？</p>
                <p class="text-sm text-on-dark-soft">記帳滿 3 個完整月後，會改用實際數字</p>
                <form class="mt-3 flex gap-2" @submit.prevent="answer('estMonthlySaving')">
                  <div class="max-w-48"><MoneyInput v-model="saving" /></div>
                  <AppButton type="submit" :loading="asking">送出</AppButton>
                </form>
              </div>
              <p v-if="askError" class="mt-2 text-sm font-bold text-[#ffb3a8]">{{ askError }}</p>
              <p class="mt-4 text-xs leading-relaxed text-on-dark-soft">
                假設：<template v-if="g.fireAssumptions.age !== null">現在 {{ g.fireAssumptions.age }} 歲；</template>
                現在資產 {{ formatMoney(g.fireAssumptions.currentAssets) }}；
                年支出 {{ formatMoney(g.fireAssumptions.annualSpending) }}；
                年儲蓄 {{ g.fireAssumptions.annualSaving ? formatMoney(g.fireAssumptions.annualSaving) : '—' }}{{ g.fireAssumptions.savingSource === 'actual' ? '（近幾個月實際平均）' : g.fireAssumptions.savingSource === 'estimate' ? '（自估）' : '' }}；
                提領率 4%、投資報酬率 6%、通膨 2%，全部以今日幣值計算。
                <template v-if="Number(g.activeLoanTotal) > 0">目前資產未扣除貸款 {{ formatMoney(g.activeLoanTotal) }}。</template>
                本結果為依假設試算，非投資建議。
              </p>
            </section>
          </div>
        </div>

        <!-- 主數字是「再存 X 就到第 N 站」，總百分比放小字（15.4）；和上面的間距放在年齡卡片的 mb-5，收合時才不會多一段空白 -->
        <section class="card card-coin p-6 sm:p-7">
          <p class="text-[15px] font-black">{{ g.nextMilestone ? `第 ${g.nextMilestone.index} 站：${g.nextMilestone.label}` : '已達成' }}</p>
          <p class="mt-2 flex flex-wrap items-end gap-x-2 text-xl font-black">
            <template v-if="g.nextMilestone">再存 <span class="font-pixel text-5xl leading-[0.85] text-coin-deep">{{ formatMoney(g.nextMilestone.remaining) }}</span></template>
            <template v-else>🎉 你已達成財富自由目標</template>
          </p>
          <p v-if="!g.achieved" class="mt-2 text-sm font-bold text-ink-soft">
            離財富自由目標還差 <span class="num">{{ formatMoney(g.remaining) }}</span>
          </p>
          <div class="mt-5 flex h-6 gap-0.5 bg-forest-deep p-[3px]" aria-hidden="true">
            <span v-for="i in PROGRESS_CELLS" :key="i" class="flex-1" :class="i <= filledCells ? 'bg-coin' : 'bg-forest-line'" />
          </div>
          <div class="mt-2 flex justify-between text-sm font-bold text-ink-soft">
            <span>目前 <strong class="num text-ink">{{ formatMoney(g.currentAmount) }}</strong></span>
            <span>已完成 {{ g.percent }}%</span>
            <span>目標 <strong class="num text-ink">{{ formatWan(g.targetAmount) }}</strong></span>
          </div>
        </section>

        <section class="card mt-5 p-6 sm:p-7">
          <h2 class="text-lg font-black">里程碑</h2>
          <!-- 手機一站一列、sm 一排 4 格；lg 以上（桌面）排成一條路線，站和站之間有進度線，目前所在那段掛「目前」標記（手機不顯示）。
               標記放在路線上方那一排、用一根細線指到進度線，兩站之間很窄（1024px 約 60px）也放得下 -->
          <ol class="mt-4 grid gap-3 sm:grid-cols-4 sm:gap-4 lg:flex lg:gap-0" :class="hasMarker ? 'lg:pt-10' : ''">
            <li v-for="(m, i) in g.milestones" :key="m.index" class="lg:flex lg:items-start" :class="i > 0 ? 'lg:flex-1' : ''">
              <div v-if="segments[i]" class="relative hidden h-[72px] flex-1 lg:block" aria-hidden="true">
                <div class="absolute inset-x-1 top-1/2 flex h-1.5 -translate-y-1/2">
                  <span class="h-full bg-moss" :style="{ width: `${segments[i].fill * 100}%` }" />
                  <span v-if="segments[i].fill < 1" class="h-full flex-1 bg-[repeating-linear-gradient(90deg,var(--color-dash)_0_6px,transparent_6px_10px)]" />
                </div>
                <div
                  v-if="segments[i].here"
                  class="absolute bottom-[calc(50%+3px)] flex -translate-x-1/2 flex-col items-center"
                  :style="{ left: `calc(0.25rem + (100% - 0.5rem) * ${segments[i].fill})` }"
                >
                  <span class="flex items-baseline gap-1.5 bg-forest-deep px-2 py-1 text-xs font-black whitespace-nowrap text-on-dark">
                    目前<span class="font-pixel text-base leading-none text-coin">{{ formatAmount(g.currentAmount) }}</span>
                  </span>
                  <span class="h-10 w-[3px] bg-forest-deep" />
                </div>
              </div>
              <div class="flex items-center gap-3 sm:flex-col sm:gap-2 sm:text-center lg:w-28 lg:flex-none">
                <span
                  class="flex h-14 w-14 shrink-0 items-center justify-center border-[3px] sm:h-[72px] sm:w-[72px]"
                  :class="m.reached ? 'border-forest-deep bg-sprout' : isNext(m.index) ? 'border-coin-deep bg-coin-soft' : 'border-dash bg-[#e6ece7]'"
                  aria-hidden="true"
                >
                  <PixelIcon v-if="m.reached" name="flag" :size="30" class="text-forest-deep" />
                  <PixelIcon v-else-if="isNext(m.index)" name="coin" :size="32" />
                  <!-- 還沒到的站是鎖頭，最後一站（財富自由）是城堡 -->
                  <PixelIcon v-else :name="isLast(m.index) ? 'castle' : 'lock'" :size="isLast(m.index) ? 27 : 21" class="text-ink-mute" />
                </span>
                <div class="min-w-0 flex-1 sm:flex-none">
                  <p class="text-xs font-black" :class="m.reached ? 'text-moss' : isNext(m.index) ? 'text-coin-deep' : 'text-ink-mute'">第 {{ m.index }} 站</p>
                  <p class="font-black" :class="m.reached || isNext(m.index) ? 'text-ink' : 'text-ink-mute'">{{ m.label }}</p>
                </div>
                <div class="text-right sm:text-center">
                  <p class="leading-none" :class="m.reached || isNext(m.index) ? 'text-ink' : 'text-ink-mute'">
                    <span class="font-pixel text-2xl">{{ splitWan(m.amount).num }}</span> <span class="text-sm font-black">{{ splitWan(m.amount).unit }}</span>
                  </p>
                  <p class="mt-1 text-xs font-bold" :class="m.reached ? 'text-moss' : isNext(m.index) ? 'text-coin-deep' : 'text-ink-mute'">
                    {{ m.reached ? '✓ 已達成' : isNext(m.index) ? '下一站' : isLast(m.index) ? '終點' : '還沒到' }}
                  </p>
                </div>
              </div>
            </li>
          </ol>
        </section>

        <p class="mt-5 text-xs leading-relaxed text-ink-mute">
          目標＝財富自由後每月花費 × 300（4% 提領率）。通膨提示：假設年通膨 2%，20 年後每月 4 萬 ≈ 5.9 萬。<br>
          目標進度依啟用帳戶合計計算，包含投資帳戶和信用卡欠款，不扣除另外記錄的貸款。這個數字不等於淨資產，也不等於馬上能用的現金。本結果為估算，非投資建議。
        </p>
      </template>
    </StateView>

    <AppModal v-model:open="formOpen" title="調整目標">
      <GoalForm v-if="editing" :initial="editing" :save="saveGoal" @cancel="editing = null" />
    </AppModal>
  </div>
</template>
