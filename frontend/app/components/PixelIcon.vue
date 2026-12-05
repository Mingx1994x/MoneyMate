<script setup lang="ts">
/**
 * 像素圖示（圖案來自設計稿，資料在 utils/pixel-sprites.ts）。
 * size 是寬度（px），高度依圖示比例；裝飾用，螢幕報讀器會略過。
 */
import { PIXEL_SPRITES, type PixelIconName } from '~/utils/pixel-sprites'

const props = withDefaults(defineProps<{ name: PixelIconName; size?: number; accent?: string }>(), { size: 24, accent: '#F2C230' })
const sprite = computed(() => PIXEL_SPRITES[props.name])
const height = computed(() => Math.round((props.size * sprite.value.h) / sprite.value.w))
</script>

<template>
  <svg :width="size" :height="height" :viewBox="`0 0 ${sprite.w} ${sprite.h}`" shape-rendering="crispEdges" aria-hidden="true" class="shrink-0">
    <path v-for="(l, i) in sprite.layers" :key="i" :d="l.d" :fill="l.fill === 'accent' ? accent : l.fill" />
  </svg>
</template>
