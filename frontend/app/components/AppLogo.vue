<script setup lang="ts">
/** Logo：像素金幣；wordmark 時旁邊加上「MONEYMATE」像素字 */
withDefaults(defineProps<{ size?: number; wordmark?: boolean }>(), { size: 32 })
</script>

<template>
  <span class="inline-flex items-center gap-2">
    <PixelIcon name="coin" :size="size" />
    <span v-if="wordmark" class="font-logo leading-none font-bold tracking-wide"><slot>MoneyMate</slot></span>
  </span>
</template>
