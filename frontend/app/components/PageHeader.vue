<script setup lang="ts">
/** 頁首：說明文字在上（小字），大標題在下（像素風設計稿的版面） */
defineProps<{ title: string; description?: string }>()
</script>

<template>
  <div class="mb-5 flex flex-wrap items-end justify-between gap-3">
    <div>
      <p v-if="description" class="mb-1 text-sm font-bold text-ink-soft">{{ description }}</p>
      <div class="flex items-center gap-3">
        <h1 class="text-3xl font-black tracking-wider text-ink md:text-[40px] md:leading-tight">{{ title }}</h1>
        <!-- 標題旁的小按鈕（例如目標頁的收合） -->
        <slot name="title-extra" />
      </div>
    </div>
    <div class="flex gap-2"><slot name="actions" /></div>
  </div>
</template>
