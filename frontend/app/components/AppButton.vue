<script setup lang="ts">
/**
 * 共用按鈕（像素風）。variant：primary（金幣）／secondary（米白）／danger（番茄紅）／soft（淺綠）／ghost（純文字）；
 * loading 時自動鎖住，避免連點
 */
const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'soft'
    size?: 'sm' | 'md' | 'lg'
    type?: 'button' | 'submit'
    loading?: boolean
    disabled?: boolean
    block?: boolean
  }>(),
  { variant: 'primary', size: 'md', type: 'button' },
)

const framed = computed(() => props.variant !== 'ghost')
const cls = computed(() => [
  'inline-flex items-center justify-center gap-1.5 font-black whitespace-nowrap transition active:translate-y-px disabled:cursor-not-allowed disabled:opacity-45 disabled:active:translate-y-0',
  framed.value ? 'notch border-[3px] border-forest-deep' : '',
  framed.value
    ? { sm: 'px-3 pt-1 pb-1.5 text-sm', md: 'px-4 pt-2 pb-2.5 text-[15px]', lg: 'px-5 pt-3 pb-3.5 text-base' }[props.size]
    : { sm: 'px-2 py-1 text-sm', md: 'px-3 py-2 text-[15px]', lg: 'px-4 py-3 text-base' }[props.size],
  {
    primary: 'bg-coin text-ink shadow-[inset_0_-4px_0_var(--color-coin-deep)] hover:bg-[#f7cf4a]',
    secondary: 'bg-paper text-ink shadow-[inset_0_-4px_0_var(--color-dash)] hover:bg-mint',
    danger: 'bg-tomato text-paper shadow-[inset_0_-4px_0_#9e2a20] hover:bg-[#dc4a3d]',
    soft: 'bg-mint text-forest shadow-[inset_0_-4px_0_var(--color-mint-line)] hover:bg-sprout-hi',
    ghost: 'text-ink-soft hover:bg-slate-100 hover:text-ink',
  }[props.variant],
  props.block ? 'w-full' : '',
])
</script>

<template>
  <button :type="type" :class="cls" :disabled="disabled || loading">
    <svg v-if="loading" class="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="3" opacity=".25" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="3" stroke-linecap="square" />
    </svg>
    <slot />
  </button>
</template>
