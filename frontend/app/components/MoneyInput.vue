<script setup lang="ts">
/** 金額輸入：手機跳數字鍵盤；v-model 是字串（API 金額也是字串） */
const model = defineModel<string>({ required: true })
withDefaults(
  defineProps<{ id?: string; invalid?: boolean; allowNegative?: boolean; size?: 'md' | 'xl'; placeholder?: string; autofocus?: boolean }>(),
  { size: 'md', placeholder: '0' },
)

function onInput(e: Event) {
  // 只留數字、小數點、負號
  const el = e.target as HTMLInputElement
  model.value = el.value.replace(/[^\d.-]/g, '')
}
</script>

<template>
  <div class="relative">
    <span
      class="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 font-pixel text-ink-mute"
      :class="size === 'xl' ? 'text-2xl' : 'text-lg'"
    >NT$</span>
    <input
      :id="id"
      :value="model"
      type="text"
      :inputmode="allowNegative ? 'text' : 'decimal'"
      autocomplete="off"
      :placeholder="placeholder"
      :aria-invalid="invalid || undefined"
      :autofocus="autofocus"
      class="field-input num"
      :class="size === 'xl' ? 'py-3 pl-16 font-pixel text-5xl leading-none' : 'pl-12'"
      @input="onInput"
    >
  </div>
</template>
