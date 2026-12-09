<script setup lang="ts">
/**
 * 自訂分類的名稱輸入（B，自訂分類 SPEC 第四節）。新增、改名共用：
 * - 新增：POST /categories（類型由呼叫端決定，建立後不能改）
 * - 改名：PATCH /categories/:id
 * 用在分類管理頁的對話框，也嵌在快速記帳的表單裡，所以這裡不用 <form>（不能放在另一個 form 裡），Enter 鍵自己處理。
 */
import { errorText, fieldErrors } from '~/lib/api-error'
import type { Category, CategoryType } from '~/types/api'
import { TX_TYPE_LABEL } from '~/utils/labels'

const props = defineProps<{ type: CategoryType; initial?: Category | null; compact?: boolean }>()
const emit = defineEmits<{ saved: [Category]; cancel: [] }>()

const api = useApi()
const toast = useToast()
const { bump } = useDataVersion()

const name = ref(props.initial?.name ?? '')
const error = ref<string | undefined>()
const saving = ref(false)
const inputId = useId()

function validate() {
  // 跟後端一樣去掉前後空白後 1–30 字（以字元計算，emoji 算 1 個字）
  const len = Array.from(name.value.trim()).length
  error.value = len === 0 ? '請輸入分類名稱' : len > 30 ? '名稱最多 30 字' : undefined
  return !error.value
}

async function submit() {
  if (saving.value || !validate()) return
  const trimmed = name.value.trim()
  if (props.initial && trimmed === props.initial.name) return emit('cancel')
  saving.value = true
  try {
    const saved = props.initial
      ? await api.patch<Category>(`/categories/${props.initial.id}`, { name: trimmed })
      : await api.post<Category>('/categories', { name: trimmed, type: props.type })
    toast.success(props.initial ? `已改名為「${saved.name}」` : `已新增分類「${saved.name}」`)
    bump()
    emit('saved', saved)
  } catch (e) {
    // 同名（CATEGORY_NAME_TAKEN）、名稱格式不對：顯示在欄位下面；上限（CATEGORY_LIMIT_REACHED）等其他錯誤也顯示在這裡
    error.value = fieldErrors(e).name ?? errorText(e)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="space-y-3">
    <AppField :label="compact ? `新增${TX_TYPE_LABEL[type]}分類` : '分類名稱'" :for="inputId" :error="error" required>
      <input
        :id="inputId"
        v-model="name"
        type="text"
        class="field-input"
        maxlength="40"
        placeholder="例如：寵物"
        :aria-invalid="!!error || undefined"
        autofocus
        @input="error = undefined"
        @keydown.enter.prevent="submit"
      >
    </AppField>
    <p v-if="!initial && !compact" class="text-xs text-slate-500">類型是「{{ TX_TYPE_LABEL[type] }}」，建立後不能修改；圖示統一是標籤</p>
    <div class="flex gap-2" :class="compact ? 'justify-end' : ''">
      <AppButton variant="secondary" :size="compact ? 'sm' : 'md'" :disabled="saving" @click="emit('cancel')">取消</AppButton>
      <AppButton :size="compact ? 'sm' : 'md'" :block="!compact" :loading="saving" @click="submit">{{ initial ? '儲存' : '新增' }}</AppButton>
    </div>
  </div>
</template>
