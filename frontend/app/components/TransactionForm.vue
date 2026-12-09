<script setup lang="ts">
/**
 * 交易表單（B 主責）。同一個元件用在：
 * - 快速記帳（mode="quick"）：只要金額＋點分類，日期／帳戶／備註收在「更多」（PRD FR-09、§17）
 * - 轉帳、繳卡費（kind="transfer"／"card"）：繳卡費＝銀行 → 信用卡的轉帳，不算支出（§15.10）
 *   繳卡費只從帳戶頁信用卡的「繳卡費」打開（start-kind="card"），只顯示繳卡費、不切換類型、不存草稿；
 *   快速記帳只有支出／收入／轉帳（11/28 會議：卡費金額會跟著切到其他類型，所以分開）
 * - 交易頁的編輯（initial 有值）
 */
import { errorText, fieldErrors } from '~/lib/api-error'
import { formatDateShort, isValidDate, todayTaipei } from '~/lib/date'
import { formatMoney, normalizeAmount, toCents, validateAmount } from '~/lib/money'
import type { Transaction, TransactionBody, TransactionType } from '~/types/api'
import { CUSTOM_CATEGORY_LIMIT, categoryIcon } from '~/utils/labels'
import { revealSelectedChip } from '~/utils/scroll-strip'

type Kind = 'expense' | 'income' | 'transfer' | 'card'

const props = withDefaults(
  defineProps<{
    mode?: 'quick' | 'full'
    initial?: Transaction | null
    startKind?: Kind
    cardId?: string
  }>(),
  { mode: 'full', initial: null, startKind: 'expense' },
)
const emit = defineEmits<{ saved: [Transaction]; cancel: [] }>()

const api = useApi()
const toast = useToast()
const { bump } = useDataVersion()
const mem = useMemory()
const { accounts, categories, usableAccounts, categoriesOf } = useLookups()

const isEdit = computed(() => !!props.initial)
// 繳卡費視窗：只有繳卡費一種，金額每次都依欠款重新帶入
const isCardOnly = !props.initial && props.startKind === 'card'
const today = todayTaipei()

// ---------- 表單值（新增時會存草稿） ----------
function blank() {
  return {
    kind: props.startKind as Kind,
    amount: '',
    categoryId: '',
    accountId: '',
    toAccountId: '',
    transactionDate: today,
    note: '',
  }
}
// 草稿只用在快速記帳、交易頁的新增；編輯和繳卡費不存，避免卡費金額被帶到下次的快速記帳
const useDraftHere = !isEdit.value && !isCardOnly
const draft = useDraftHere ? useDraft(`tx-${props.mode}`, blank) : null
const form = draft ? draft.values : ref(blank())
if (props.initial) {
  const t = props.initial
  form.value = {
    kind: t.transactionType, amount: String(Number(t.amount)), categoryId: t.categoryId ?? '',
    accountId: t.accountId, toAccountId: t.toAccountId ?? '', transactionDate: t.transactionDate, note: t.note ?? '',
  }
} else {
  if (props.startKind !== 'expense' || props.cardId) {
    form.value.kind = props.startKind
    if (props.cardId) form.value.toAccountId = props.cardId
  }
  // 改版前存的草稿可能停在繳卡費：快速記帳已經沒有這個類型，改回支出、清掉卡費帶入的金額
  if (!isCardOnly && form.value.kind === 'card') {
    form.value.kind = 'expense'
    form.value.amount = ''
    form.value.toAccountId = ''
  }
  // 日期一律從今天開始（AC-21）：草稿只留金額、分類等內容，日期不沿用上次選的；要補記別天的，在表單裡改
  form.value.transactionDate = today
}

const showMore = ref(props.mode === 'full')
const errors = ref<Record<string, string | undefined>>({})
const submitError = ref<string | null>(null)
const saving = ref(false)

const txType = computed<TransactionType>(() => (form.value.kind === 'card' ? 'transfer' : form.value.kind))
const isTransfer = computed(() => txType.value === 'transfer')

// ---------- 選項 ----------
const fromOptions = computed(() => {
  // 繳卡費：只能從現金／銀行付
  const list = form.value.kind === 'card'
    ? usableAccounts.value.filter((a) => a.accountType === 'cash' || a.accountType === 'bank')
    : usableAccounts.value
  // 編輯舊交易時，保留原本的帳戶（就算已停用也顯示，後端會擋）
  const orig = props.initial ? (accounts.data.value ?? []).find((a) => a.id === props.initial!.accountId) : undefined
  return orig && !list.includes(orig) ? [orig, ...list] : list
})
const toOptions = computed(() => {
  const list = form.value.kind === 'card'
    ? usableAccounts.value.filter((a) => a.accountType === 'credit_card')
    : usableAccounts.value
  return list.filter((a) => a.id !== form.value.accountId)
})
const sortedCategories = computed(() => {
  if (isTransfer.value) return []
  const usage = mem.categoryUsage()
  const list = [...categoriesOf(txType.value as 'income' | 'expense')].sort(
    (a, b) => (usage[b.id] ?? 0) - (usage[a.id] ?? 0) || a.sortOrder - b.sortOrder,
  )
  // 編輯舊交易時，它的分類已經停用：多顯示這一顆並保持選取，沒改分類就能照常儲存（SPEC R9）
  const orig = props.initial ? (categories.data.value ?? []).find((c) => c.id === props.initial!.categoryId) : undefined
  return orig && !orig.isActive && orig.type === txType.value ? [orig, ...list] : list
})

// ---------- 在表單裡直接新增分類（自訂分類 SPEC 第四節、11/28 會議） ----------
const addingCategory = ref(false)
const canAddCategory = computed(() => !isEdit.value && !isTransfer.value)
const customCount = computed(() => sortedCategories.value.filter((c) => c.code === null && c.isActive).length)
function onCategoryCreated(c: { id: string }) {
  addingCategory.value = false
  // 建好就選起來，但不自動存：讓使用者確認後再按「記下來」
  form.value.categoryId = c.id
  errors.value.categoryId = undefined
}
// 手機上分類一排左右滑：分類載入、這一排出現時，把已選的分類捲到看得到的地方（點分類時不捲）
const categoryStrip = ref<HTMLElement>()
watch([() => categories.data.value, categoryStrip], () => revealSelectedChip(categoryStrip.value), { flush: 'post' })
const selectedCard = computed(() => (accounts.data.value ?? []).find((a) => a.id === form.value.toAccountId))
const cardDebt = computed(() => (selectedCard.value ? Math.max(0, -toCents(selectedCard.value.currentBalance)) : 0))

// ---------- 預設值：帳戶＝上次使用、分類＝上次使用 ----------
function applyDefaults() {
  if (isEdit.value) return
  const f = form.value
  const from = fromOptions.value
  if (!from.some((a) => a.id === f.accountId)) {
    const last = mem.lastAccountId()
    f.accountId = from.find((a) => a.id === last)?.id ?? from.find((a) => a.accountType === 'bank')?.id ?? from[0]?.id ?? ''
  }
  if (isTransfer.value) {
    if (!toOptions.value.some((a) => a.id === f.toAccountId)) f.toAccountId = toOptions.value[0]?.id ?? ''
    f.categoryId = ''
  } else {
    f.toAccountId = ''
    if (!sortedCategories.value.some((c) => c.id === f.categoryId)) f.categoryId = ''
  }
  if (f.kind === 'card' && !f.amount && cardDebt.value > 0) f.amount = String(cardDebt.value / 100)
}
watch([() => accounts.data.value, () => categories.data.value, () => form.value.kind], applyDefaults)
watch(() => form.value.toAccountId, () => {
  if (form.value.kind === 'card' && cardDebt.value > 0 && !isEdit.value) form.value.amount = String(cardDebt.value / 100)
})

// ---------- 帳戶不夠用時的引導（D-A-009、AC-21） ----------
// 完全沒有可用帳戶時，整個表單換成「建立帳戶」（下面 template 的第一個判斷）；
// 這裡處理有帳戶、但不夠目前類型用的情況：顯示說明和新增按鈕，不顯示空的帳戶選單
type GuideAction = { label: string; to: string }
const accountGuide = computed<{ title: string; text: string; actions: GuideAction[] } | null>(() => {
  if (isEdit.value) return null
  const list = usableAccounts.value
  if (form.value.kind === 'transfer' && list.length < 2) {
    return {
      title: '轉帳需要兩個帳戶',
      text: `你目前只有「${list[0]?.name ?? ''}」一個帳戶，先新增另一個帳戶，才能在兩個帳戶之間轉帳。`,
      actions: [{ label: '新增帳戶', to: '/accounts?new=1' }],
    }
  }
  if (form.value.kind === 'card') {
    const noCard = !list.some((a) => a.accountType === 'credit_card')
    const noPayer = !list.some((a) => a.accountType === 'cash' || a.accountType === 'bank')
    if (!noCard && !noPayer) return null
    const actions: GuideAction[] = []
    if (noCard) actions.push({ label: '新增信用卡帳戶', to: '/accounts?new=1&type=credit_card' })
    if (noPayer) actions.push({ label: '新增現金或銀行帳戶', to: '/accounts?new=1&type=bank' })
    return {
      title: noCard && noPayer ? '還沒有信用卡，也沒有現金或銀行帳戶' : noCard ? '還沒有信用卡帳戶' : '還沒有現金或銀行帳戶',
      text: '繳卡費是從現金或銀行帳戶付錢給信用卡，兩種帳戶都要有。',
      actions,
    }
  }
  return null
})

function setKind(k: Kind) {
  form.value.kind = k
  errors.value = {}
  addingCategory.value = false
}

function pickCategory(id: string) {
  form.value.categoryId = id
  errors.value.categoryId = undefined
  // 快速記帳：金額已填好時，點分類就直接存（2 次操作完成一筆）
  if (props.mode === 'quick' && !validateAmount(form.value.amount)) void submit()
}

// ---------- 送出 ----------
function validate() {
  const f = form.value
  const e: Record<string, string | undefined> = {}
  e.amount = validateAmount(f.amount)
  if (!isTransfer.value && !f.categoryId) e.categoryId = '請點一個分類'
  if (!f.accountId) e.accountId = '請選擇帳戶'
  if (isTransfer.value && !f.toAccountId) e.toAccountId = '請選擇轉入帳戶'
  if (isTransfer.value && f.toAccountId && f.toAccountId === f.accountId) e.toAccountId = '轉出和轉入不能是同一個帳戶'
  if (!isValidDate(f.transactionDate)) e.transactionDate = '請選擇有效的日期'
  // 跟後端一樣以字元（code point）計算，emoji 算 1 個字
  if (Array.from(f.note).length > 200) e.note = '備註最多 200 字'
  return showErrors(e)
}

/** 表單上有顯示錯誤的欄位（和後端 details.field 同名） */
const FORM_FIELDS = ['amount', 'categoryId', 'accountId', 'toAccountId', 'transactionDate', 'note']

/** 顯示欄位錯誤；錯誤在「更多」裡面時自動展開 */
function showErrors(e: Record<string, string | undefined>) {
  errors.value = e
  if (e.accountId || e.toAccountId || e.transactionDate || e.note) showMore.value = true
  return !Object.values(e).some(Boolean)
}

async function submit() {
  if (saving.value || !validate()) return
  const f = form.value
  const body: TransactionBody = {
    transactionType: txType.value,
    amount: normalizeAmount(f.amount),
    accountId: f.accountId,
    toAccountId: isTransfer.value ? f.toAccountId : null,
    categoryId: isTransfer.value ? null : f.categoryId,
    transactionDate: f.transactionDate,
    note: f.note.trim() || null,
  }
  saving.value = true
  submitError.value = null
  try {
    const saved = props.initial
      ? await api.patch<Transaction>(`/transactions/${props.initial.id}`, body)
      : await api.post<Transaction>('/transactions', body)
    mem.setLastAccountId(f.accountId)
    if (body.categoryId) {
      mem.setLastCategoryId(body.transactionType, body.categoryId)
      mem.bumpCategory(body.categoryId)
    }
    draft?.clear()
    const label = f.kind === 'card' ? '繳卡費' : f.kind === 'transfer' ? '轉帳' : f.kind === 'income' ? '收入' : '支出'
    toast.success(`已${isEdit.value ? '更新' : '記下'}${label} ${formatMoney(body.amount)}`)
    bump()
    emit('saved', saved)
  } catch (e) {
    // 後端的欄位錯誤（details）顯示在對應的欄位下面，其他的顯示在表單上方
    const fields = fieldErrors(e)
    const shown = Object.keys(fields).filter((k) => FORM_FIELDS.includes(k))
    if (shown.length) showErrors(fields)
    else submitError.value = errorText(e)
  } finally {
    saving.value = false
  }
}

// 繳卡費不在這裡切換（只從帳戶頁打開）
const KIND_OPTIONS = [
  { value: 'expense' as Kind, label: '支出' },
  { value: 'income' as Kind, label: '收入' },
  { value: 'transfer' as Kind, label: '轉帳' },
]
const accountLabel = (a: { name: string; currentBalance: string; isActive: boolean }) =>
  `${a.name}（${formatMoney(a.currentBalance)}）${a.isActive ? '' : '［已停用］'}`
const summaryText = computed(() => {
  const acc = fromOptions.value.find((a) => a.id === form.value.accountId)
  const date = form.value.transactionDate === today ? '今天' : isValidDate(form.value.transactionDate) ? formatDateShort(form.value.transactionDate) : '?'
  return `${acc?.name ?? '未選帳戶'} · ${date}${form.value.note ? ' · 有備註' : ''}`
})
</script>

<template>
  <!-- 帳戶或分類載入失敗：不要一直轉圈 -->
  <div v-if="accounts.error.value || categories.error.value" class="py-6 text-center">
    <p class="text-sm text-rose-700">{{ accounts.error.value ?? categories.error.value }}</p>
    <AppButton variant="secondary" class="mt-3" @click="accounts.reload(); categories.reload()">重試</AppButton>
  </div>
  <div v-else-if="!accounts.data.value || !categories.data.value" class="space-y-3 py-2" aria-busy="true">
    <div class="h-10 animate-pulse rounded-xl bg-slate-100" />
    <div class="h-16 animate-pulse rounded-xl bg-slate-100" />
    <div class="h-24 animate-pulse rounded-xl bg-slate-100" />
  </div>
  <!-- 還沒有可用帳戶：先引導建立（AC-21） -->
  <div v-else-if="usableAccounts.length === 0" class="py-6 text-center">
    <p class="text-3xl">🏦</p>
    <p class="mt-2 font-semibold text-slate-800">先建立一個帳戶，才能開始記帳</p>
    <p class="mt-1 text-sm text-slate-500">例如「現金錢包」或你的薪轉帳戶</p>
    <NuxtLink to="/accounts?new=1" @click="emit('cancel')">
      <AppButton class="mt-4">建立帳戶</AppButton>
    </NuxtLink>
  </div>

  <form v-else class="space-y-4" novalidate @submit.prevent="submit">
    <FormError :message="submitError" />
    <p v-if="draft?.hasDraft.value" class="text-xs text-slate-500">
      已帶入上次沒存的內容 · <button type="button" class="underline" @click="draft?.clear()">清除</button>
    </p>

    <Segmented v-if="!isCardOnly" :model-value="form.kind" :options="KIND_OPTIONS" label="交易類型" @update:model-value="setKind" />

    <!-- 帳戶不夠目前的類型用：說明＋新增按鈕，不顯示空的選單（D-A-009）。切回支出、收入就能繼續記 -->
    <div v-if="accountGuide" class="rounded-xl bg-slate-50 px-4 py-6 text-center">
      <p class="font-semibold text-slate-800">{{ accountGuide.title }}</p>
      <p class="mt-1 text-sm text-slate-500">{{ accountGuide.text }}</p>
      <div class="mt-4 flex flex-wrap justify-center gap-2">
        <NuxtLink v-for="g in accountGuide.actions" :key="g.to" :to="g.to" @click="emit('cancel')">
          <AppButton>{{ g.label }}</AppButton>
        </NuxtLink>
        <AppButton variant="secondary" @click="emit('cancel')">取消</AppButton>
      </div>
    </div>

    <template v-else>

    <AppField label="金額" for="tx-amount" :error="errors.amount" required>
      <MoneyInput id="tx-amount" v-model="form.amount" :size="mode === 'quick' ? 'xl' : 'md'" :invalid="!!errors.amount" autofocus />
      <p v-if="form.kind === 'card' && selectedCard" class="mt-1 text-xs text-slate-500">
        {{ selectedCard.name }} 目前欠款 {{ formatMoney(cardDebt / 100) }}；可以只繳一部分
      </p>
    </AppField>

    <!-- 分類按鈕（常用的排前面） -->
    <AppField v-if="!isTransfer" label="分類" :error="errors.categoryId" required>
      <!-- 手機：一排左右滑（露出半個按鈕提示還有更多）；桌面：一排 5 個的格狀 -->
      <div ref="categoryStrip" class="-mx-1 flex snap-x gap-2 overflow-x-auto p-1 sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:p-0">
        <button
          v-for="c in sortedCategories"
          :key="c.id"
          type="button"
          class="chip w-16 shrink-0 snap-start flex-col gap-0.5 px-1 py-2 sm:w-auto"
          :class="form.categoryId === c.id ? 'chip-on' : 'chip-off'"
          :aria-pressed="form.categoryId === c.id"
          @click="pickCategory(c.id)"
        >
          <PixelIcon :name="categoryIcon(c)" :size="18" />
          <span class="max-w-full truncate text-xs">{{ c.isActive ? c.name : `${c.name}（已停用）` }}</span>
        </button>
        <!-- 自訂分類滿 10 個就不顯示（後端也會擋）；改名、停用、刪除到分類頁 -->
        <button
          v-if="canAddCategory && !addingCategory && customCount < CUSTOM_CATEGORY_LIMIT"
          type="button"
          class="chip chip-off w-16 shrink-0 snap-start flex-col gap-0.5 border-dashed px-1 py-2 text-brand-700 sm:w-auto"
          @click="addingCategory = true"
        >
          <span class="text-lg font-black leading-none">＋</span>
          <span class="max-w-full truncate text-xs">新增分類</span>
        </button>
      </div>
      <div v-if="addingCategory" class="mt-2 bg-slate-50 p-3">
        <CategoryNameForm :type="txType as 'income' | 'expense'" compact @saved="onCategoryCreated" @cancel="addingCategory = false" />
        <p class="mt-2 text-xs text-slate-500">自訂分類的圖示統一是標籤；改名、停用、刪除到 <NuxtLink to="/categories" class="underline" @click="emit('cancel')">分類</NuxtLink> 頁</p>
      </div>
      <p v-if="mode === 'quick'" class="mt-1 text-xs text-slate-400">填好金額後點分類就會直接存</p>
    </AppField>

    <!-- 轉帳／繳卡費 -->
    <div v-if="isTransfer" class="grid gap-4 sm:grid-cols-2">
      <AppField :label="form.kind === 'card' ? '從哪個帳戶付' : '轉出帳戶'" for="tx-from" :error="errors.accountId" required>
        <select id="tx-from" v-model="form.accountId" class="field-input" :aria-invalid="!!errors.accountId || undefined">
          <option v-for="a in fromOptions" :key="a.id" :value="a.id">{{ accountLabel(a) }}</option>
        </select>
      </AppField>
      <AppField :label="form.kind === 'card' ? '繳哪張信用卡' : '轉入帳戶'" for="tx-to" :error="errors.toAccountId" required>
        <select id="tx-to" v-model="form.toAccountId" class="field-input" :aria-invalid="!!errors.toAccountId || undefined">
          <option value="" disabled>請選擇</option>
          <option v-for="a in toOptions" :key="a.id" :value="a.id">{{ accountLabel(a) }}</option>
        </select>
      </AppField>
    </div>

    <!-- 更多：日期、帳戶、備註 -->
    <button
      v-if="mode === 'quick' && !showMore"
      type="button"
      class="flex w-full items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5 text-left text-sm text-slate-600 hover:bg-slate-100"
      @click="showMore = true"
    >
      <span>{{ summaryText }}</span>
      <span class="font-semibold text-brand-700">更多 ▾</span>
    </button>
    <div v-if="showMore" class="grid gap-4 sm:grid-cols-2">
      <AppField label="日期" for="tx-date" :error="errors.transactionDate" required :hint="form.transactionDate > today ? '未來日期：不會算進目前餘額，到了那天才算' : undefined">
        <input id="tx-date" v-model="form.transactionDate" type="date" class="field-input" :aria-invalid="!!errors.transactionDate || undefined">
      </AppField>
      <AppField v-if="!isTransfer" label="帳戶" for="tx-account" :error="errors.accountId" required>
        <select id="tx-account" v-model="form.accountId" class="field-input" :aria-invalid="!!errors.accountId || undefined">
          <option v-for="a in fromOptions" :key="a.id" :value="a.id">{{ accountLabel(a) }}</option>
        </select>
      </AppField>
      <AppField label="備註" for="tx-note" :error="errors.note" class="sm:col-span-2">
        <input id="tx-note" v-model="form.note" type="text" class="field-input" placeholder="選填，例如：午餐">
      </AppField>
    </div>

    <div class="flex gap-2 pt-1">
      <AppButton variant="secondary" :disabled="saving" @click="emit('cancel')">取消</AppButton>
      <AppButton type="submit" :loading="saving" block size="lg">
        {{ isEdit ? '儲存修改' : form.kind === 'card' ? '繳卡費' : '記下來' }}
      </AppButton>
    </div>
    </template>
  </form>
</template>
