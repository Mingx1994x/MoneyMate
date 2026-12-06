<script setup lang="ts" generic="T extends string">
/** 分段按鈕（取代下拉選單，少一次點擊）；像素風：深綠框，選中的是深綠底金字 */
const model = defineModel<T>({ required: true })
defineProps<{ options: { value: T; label: string }[]; label?: string }>()
</script>

<template>
  <div class="grid border-[3px] border-forest-deep bg-paper p-[3px]" :style="{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }" role="radiogroup" :aria-label="label">
    <button
      v-for="o in options"
      :key="o.value"
      type="button"
      role="radio"
      :aria-checked="model === o.value"
      class="px-2 py-1.5 text-sm font-black transition"
      :class="model === o.value ? 'bg-forest-deep text-coin' : 'text-ink-soft hover:bg-mint hover:text-ink'"
      @click="model = o.value"
    >
      {{ o.label }}
    </button>
  </div>
</template>
