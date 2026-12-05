<template>
  <div class="relative flex min-h-screen flex-col items-center overflow-hidden px-4 py-10">
    <!-- 背景漂浮的像素道具（裝飾） -->
    <div class="pointer-events-none absolute inset-0 opacity-70" aria-hidden="true">
      <PixelIcon name="coin" :size="72" class="absolute top-[12%] left-[12%] animate-float" />
      <PixelIcon name="sparkle" :size="21" class="absolute top-[30%] left-[20%] animate-float [animation-delay:-2s]" />
      <PixelIcon name="gemSky" :size="56" class="absolute top-[64%] left-[25%] hidden animate-float [animation-delay:-5s] sm:block" />
      <PixelIcon name="gemGreen" :size="44" class="absolute top-[78%] left-[8%] animate-float [animation-delay:-7s]" />
      <PixelIcon name="sparkle" :size="35" class="absolute top-[10%] right-[24%] animate-float [animation-delay:-4s]" />
      <PixelIcon name="coin" :size="56" class="absolute top-[18%] right-[13%] animate-float [animation-delay:-1s]" />
      <PixelIcon name="heart" :size="40" class="absolute top-[60%] right-[11%] hidden animate-float [animation-delay:-6s] sm:block" />
      <PixelIcon name="gemGreen" :size="33" class="absolute top-[45%] right-[22%] hidden animate-float [animation-delay:-3s] sm:block" />
    </div>

    <div class="relative mb-8 flex flex-col items-center gap-3">
      <div class="flex items-center gap-3 sm:gap-4">
        <PixelIcon name="logo" :size="48" />
        <span class="font-logo text-3xl font-bold tracking-wider text-ink uppercase [text-shadow:3px_3px_0_var(--color-sprout)] sm:text-5xl">MoneyMate</span>
      </div>
      <p class="text-sm font-bold text-ink-soft sm:text-base">記帳、繳帳單，一站一站走到財富自由</p>
    </div>
    <div class="relative w-full max-w-md">
      <slot />
    </div>
    <p class="relative mt-8 max-w-md text-center text-xs text-ink-mute">記帳＋理財＋懶人友善。所有推算皆為估計，非投資建議。</p>
  </div>
</template>
