<script setup lang="ts">
/**
 * 分類管理頁（B）— 自訂分類 SPEC 第四節、PRD 15.13、US-22、FR-29
 * - 系統分類只顯示，不能改名、停用、刪除（R1）
 * - 自訂分類：改名、停用／啟用、刪除。用過的不能刪（R8），後端回 CATEGORY_IN_USE 時改問要不要停用
 * - 每種類型最多 10 個啟用中的自訂分類（R11），停用的不算
 * - 新增也可以在快速記帳裡直接做（TransactionForm 的「＋ 新增分類」），這頁負責其餘的管理
 */
import { ApiError, errorText } from '~/lib/api-error'
import type { Category, CategoryType, ListResponse } from '~/types/api'
import { CUSTOM_CATEGORY_LIMIT, TX_TYPE_LABEL, categoryIcon } from '~/utils/labels'

const api = useApi()
const toast = useToast()
const { confirm } = useConfirm()
const { bump } = useDataVersion()

const type = ref<CategoryType>('expense')
const TYPES = [
  { value: 'expense' as CategoryType, label: '支出' },
  { value: 'income' as CategoryType, label: '收入' },
]

const list = useResource(() => api.get<ListResponse<Category>>('/categories', { includeInactive: true }).then((r) => r.items))
const ofType = computed(() => (list.data.value ?? []).filter((c) => c.type === type.value))
const systemCats = computed(() => ofType.value.filter((c) => c.code !== null))
// 啟用中的在前，停用的在後；同一組依後端的順序（名稱）
const customCats = computed(() => {
  const mine = ofType.value.filter((c) => c.code === null)
  return [...mine.filter((c) => c.isActive), ...mine.filter((c) => !c.isActive)]
})
const activeCustomCount = computed(() => customCats.value.filter((c) => c.isActive).length)
const atLimit = computed(() => activeCustomCount.value >= CUSTOM_CATEGORY_LIMIT)

// ---------- 新增／改名 ----------
const editing = ref<Category | 'new' | null>(null)
const formOpen = computed({ get: () => editing.value !== null, set: (v) => !v && (editing.value = null) })

// ---------- 停用／啟用／刪除 ----------
const busy = ref<string | null>(null)
async function run(id: string, fn: () => Promise<unknown>, okText: string) {
  busy.value = id
  try {
    await fn()
    toast.success(okText)
    bump()
  } catch (e) {
    // 重新啟用時撞名（CATEGORY_NAME_TAKEN）或超過上限（CATEGORY_LIMIT_REACHED）：直接顯示後端的 message
    toast.error(errorText(e))
  } finally {
    busy.value = null
  }
}

async function toggleActive(c: Category) {
  if (c.isActive) {
    const ok = await confirm({
      title: `停用「${c.name}」？`,
      message: '停用後不會出現在記帳、帳單的分類選單；舊的交易和帳單照樣顯示這個分類。之後可以重新啟用。',
      confirmText: '停用',
    })
    if (ok) await run(c.id, () => api.patch(`/categories/${c.id}`, { isActive: false }), '已停用')
  } else {
    await run(c.id, () => api.patch(`/categories/${c.id}`, { isActive: true }), '已重新啟用')
  }
}

async function remove(c: Category) {
  const ok = await confirm({ title: `刪除「${c.name}」？`, message: '刪除後無法復原。', confirmText: '刪除', danger: true })
  if (!ok) return
  busy.value = c.id
  try {
    await api.del(`/categories/${c.id}`)
    toast.success('已刪除')
    bump()
  } catch (e) {
    busy.value = null
    // 用過的分類不能刪（R8）：改問要不要停用
    if (e instanceof ApiError && e.code === 'CATEGORY_IN_USE') {
      if (!c.isActive) return toast.error(e.message)
      const off = await confirm({
        title: `不能刪除「${c.name}」`,
        message: '這個分類已經有交易或帳單用過，可以改成停用：不會出現在選單，舊的紀錄照樣顯示。',
        confirmText: '改成停用',
      })
      if (off) await run(c.id, () => api.patch(`/categories/${c.id}`, { isActive: false }), '已停用')
      return
    }
    toast.error(errorText(e))
  } finally {
    if (busy.value === c.id) busy.value = null
  }
}
</script>

<template>
  <div>
    <PageHeader title="分類" description="記帳、帳單用的分類。系統分類不能修改，可以新增自己的分類。">
      <template #actions>
        <AppButton :disabled="atLimit" @click="editing = 'new'">＋ 新增分類</AppButton>
      </template>
    </PageHeader>

    <Segmented v-model="type" :options="TYPES" label="分類類型" class="mb-4 max-w-xs" />

    <StateView :loading="list.loading.value" :error="list.error.value" :has-data="!!list.data.value" @retry="list.reload">
      <!-- 系統分類：只顯示 -->
      <section class="card p-4">
        <h2 class="text-sm font-black text-slate-700">系統分類</h2>
        <p class="text-xs text-slate-500">所有人共用，不能改名、停用或刪除</p>
        <div class="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
          <div v-for="c in systemCats" :key="c.id" class="flex flex-col items-center gap-0.5 bg-slate-50 px-1 py-2 text-slate-600">
            <PixelIcon :name="categoryIcon(c)" :size="18" />
            <span class="max-w-full truncate text-xs">{{ c.name }}</span>
          </div>
        </div>
      </section>

      <!-- 自訂分類 -->
      <section class="card mt-4 overflow-hidden">
        <div class="flex flex-wrap items-baseline justify-between gap-2 px-4 pt-4">
          <h2 class="text-sm font-black text-slate-700">我的{{ TX_TYPE_LABEL[type] }}分類</h2>
          <p class="text-xs" :class="atLimit ? 'text-amber-700' : 'text-slate-500'">
            啟用中 {{ activeCustomCount }}／{{ CUSTOM_CATEGORY_LIMIT }}{{ atLimit ? '，已達上限，可以停用不用的分類' : '' }}
          </p>
        </div>
        <div v-if="customCats.length === 0" class="px-4 py-8 text-center">
          <p class="text-sm text-slate-500">還沒有自己的{{ TX_TYPE_LABEL[type] }}分類</p>
          <AppButton class="mt-3" size="sm" variant="secondary" @click="editing = 'new'">＋ 新增分類</AppButton>
        </div>
        <ul v-else class="mt-2 divide-y-2 divide-dashed divide-dash border-t-2 border-dashed border-dash">
          <li v-for="c in customCats" :key="c.id" class="flex flex-wrap items-center gap-3 px-4 py-3 sm:flex-nowrap" :class="{ 'opacity-60': !c.isActive }">
            <div class="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-forest-deep bg-mint text-forest-deep">
              <PixelIcon :name="categoryIcon(c)" :size="27" />
            </div>
            <div class="flex min-w-0 flex-1 items-center gap-1.5">
              <span class="truncate font-black text-slate-900">{{ c.name }}</span>
              <AppBadge v-if="!c.isActive">已停用</AppBadge>
            </div>
            <div class="flex w-full justify-end gap-1 sm:w-auto">
              <!-- 停用中也能改名：重新啟用時撞名（R7）要先改名 -->
              <AppButton size="sm" variant="ghost" @click="editing = c">改名</AppButton>
              <AppButton size="sm" variant="ghost" :loading="busy === c.id" @click="toggleActive(c)">{{ c.isActive ? '停用' : '啟用' }}</AppButton>
              <AppButton size="sm" variant="ghost" class="text-rose-600" :disabled="busy === c.id" @click="remove(c)">刪除</AppButton>
            </div>
          </li>
        </ul>
      </section>
    </StateView>

    <AppModal v-model:open="formOpen" :title="editing === 'new' ? `新增${TX_TYPE_LABEL[type]}分類` : '分類改名'">
      <CategoryNameForm
        v-if="editing"
        :key="editing === 'new' ? 'new' : editing.id"
        :type="editing === 'new' ? type : editing.type"
        :initial="editing === 'new' ? null : editing"
        @saved="editing = null"
        @cancel="editing = null"
      />
    </AppModal>
  </div>
</template>
