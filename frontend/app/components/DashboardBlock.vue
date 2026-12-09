<script setup lang="ts">
/**
 * Dashboard 的一個可隱藏區塊（B，#117）。編輯版面時外面加一圈虛線框，上方多一條標題列（區塊名稱＋「隱藏」）；
 * 報表只剩這一個時按鈕停用，提示至少要留一個。
 * 標題列放在區塊上方、不疊在內容上，所以不會擋到月份切換這類右上角的按鈕。
 */
import type { DashboardBlock } from '~/types/api'

const props = defineProps<{ code: DashboardBlock }>()
const layout = useDashboardLayout()
const toast = useToast()
const label = computed(() => layout.blocks.find((b) => b.code === props.code)?.label ?? '')

async function hide() {
  try {
    await layout.hide(props.code)
  } catch {
    toast.error('沒有存到，請再試一次')
  }
}
</script>

<template>
  <!-- 編輯時用 grid 排標題列和內容，內容的 h-full 才會撐滿剩下的高度（並排的兩張卡一樣高）；grid-cols-1 讓長名稱不會撐寬 -->
  <div
    v-if="layout.isVisible(code)"
    :class="layout.editing.value ? 'grid grid-cols-1 grid-rows-[auto_1fr] gap-2 outline-2 outline-offset-4 outline-moss/50 outline-dashed' : ''"
  >
    <div v-if="layout.editing.value" class="flex items-center justify-between gap-2">
      <span class="truncate bg-forest-deep px-2 py-1 text-xs font-black text-on-dark">{{ label }}</span>
      <AppButton
        size="sm"
        variant="secondary"
        :disabled="!layout.canHide(code)"
        :title="layout.canHide(code) ? `隱藏「${label}」` : '報表至少要留一個區塊'"
        :aria-label="`隱藏「${label}」`"
        @click="hide"
      >
        隱藏
      </AppButton>
    </div>
    <slot />
  </div>
</template>
