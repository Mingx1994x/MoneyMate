<script setup lang="ts">
/** 小標籤（像素風：直角、2px 框） */
const props = withDefaults(defineProps<{ tone?: 'gray' | 'green' | 'amber' | 'red' | 'blue' | 'violet' }>(), { tone: 'gray' })
const cls = computed(
  () =>
    ({
      gray: 'border-slate-300 bg-slate-100 text-slate-700',
      green: 'border-moss bg-mint text-forest',
      amber: 'border-coin-deep bg-coin-soft text-amber-800',
      red: 'border-tomato bg-tomato text-paper',
      blue: 'border-[#3f86b8] bg-[#dceefa] text-[#235c86]',
      violet: 'border-violet-400 bg-violet-100 text-violet-800',
    })[props.tone],
)
</script>

<template>
  <span class="inline-flex items-center border-2 px-1.5 py-px text-xs font-black whitespace-nowrap" :class="cls"><slot /></span>
</template>
