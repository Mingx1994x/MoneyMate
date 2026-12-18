<script setup lang="ts">
/** 共用版型（A 負責，像素風設計稿）：桌面左側深綠側欄、手機頂部列與底部導覽、右下角「＋」快速記帳 */
import { isSimulatingFailure, mockServer, setSimulateFailure } from '~/mock/client'
import type { PixelIconName } from '~/utils/pixel-sprites'

const route = useRoute()
const { displayName, me, logout } = useAuth()
const quick = useQuickAdd()
const { bump } = useDataVersion()
const { confirm } = useConfirm()
const toast = useToast()
const config = useRuntimeConfig()
const isMock = config.public.apiMode === 'mock'

const NAV: { to: string; label: string; icon: PixelIconName }[] = [
  { to: '/', label: '總覽', icon: 'home' },
  { to: '/transactions', label: '交易', icon: 'swap' },
  { to: '/bills', label: '帳單', icon: 'receipt' },
  { to: '/accounts', label: '帳戶', icon: 'wallet' },
  { to: '/loans', label: '貸款', icon: 'bank' },
  { to: '/goal', label: '目標', icon: 'flag' },
  { to: '/categories', label: '分類', icon: 'tag' },
]
// 手機底部只放 4 個；貸款、目標在頂部，分類在「⋯」選單裡
const MOBILE_NAV = NAV.filter((n) => n.to !== '/goal' && n.to !== '/loans' && n.to !== '/categories')
const isActive = (to: string) => (to === '/' ? route.path === '/' : route.path.startsWith(to))

// ---------- 中間那組漂浮道具：碰到內容就隱藏 ----------
// 中間那組固定在 main 60% 的高度；如果剛好壓在卡片邊緣，會半露在卡片外、浮動時鑽進鑽出。
// 所以檢查道具範圍（往外多留 16px，往上再加浮動的 10px）裡有沒有「畫得出來」的內容：
// 有背景、邊框、陰影，或是最底層的元素（文字、圖示、輸入框）。透明的外框、留白不算，空白狀態下方的空間還是會顯示。
const mainEl = ref<HTMLElement | null>(null)
const pageEl = ref<HTMLElement | null>(null)
const midDecorEl = ref<HTMLElement | null>(null)
const showMidDecor = ref(false)
const FLOAT_PX = 10 // animate-float 往上浮的距離（main.css）
const DECOR_GAP_PX = 16
function isPainted(el: Element) {
  if (el.childElementCount === 0) return true
  const cs = getComputedStyle(el)
  return cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || cs.backgroundImage !== 'none' || Number.parseFloat(cs.borderTopWidth) > 0
    || Number.parseFloat(cs.borderBottomWidth) > 0 || cs.boxShadow !== 'none'
}
function checkMidDecor() {
  const page = pageEl.value
  const mid = midDecorEl.value
  if (!page || !mid || !mid.offsetParent) return // 1024px 以下整組不顯示（display: none）
  // 道具的實際範圍：各個道具的聯集（愛心用負 margin 往下超出外框，所以不能只看外框）
  const rects = [...mid.children].map((c) => c.getBoundingClientRect())
  const top = Math.min(...rects.map((r) => r.top)) - FLOAT_PX - DECOR_GAP_PX
  const bottom = Math.max(...rects.map((r) => r.bottom)) + FLOAT_PX + DECOR_GAP_PX
  const left = Math.min(...rects.map((r) => r.left)) - DECOR_GAP_PX
  const right = Math.max(...rects.map((r) => r.right)) + DECOR_GAP_PX
  for (const el of page.querySelectorAll('*')) {
    const r = el.getBoundingClientRect()
    if (!r.width || !r.height || r.bottom <= top || r.top >= bottom || r.right <= left || r.left >= right) continue
    if (isPainted(el)) {
      showMidDecor.value = false
      return
    }
  }
  showMidDecor.value = true
}
let resizeObserver: ResizeObserver | undefined
onMounted(() => {
  // 內容高度（資料載入、展開收合）和 main 高度（跟著視窗）變了都重新判斷；換頁時高度可能剛好一樣，另外檢查一次
  resizeObserver = new ResizeObserver(checkMidDecor)
  for (const el of [pageEl.value, mainEl.value]) if (el) resizeObserver.observe(el)
  checkMidDecor()
})
watch(() => route.fullPath, () => nextTick(checkMidDecor))
onBeforeUnmount(() => resizeObserver?.disconnect())

// ---------- Demo 工具 ----------
const toolsOpen = ref(false)
const failing = ref(false)
onMounted(() => (failing.value = isMock && isSimulatingFailure()))
function toggleFail() {
  failing.value = !failing.value
  setSimulateFailure(failing.value)
  toast.info(failing.value ? '已開啟：所有儲存都會失敗（測試錯誤畫面）' : '已關閉模擬失敗')
}
async function resetDemo() {
  const ok = await confirm({ title: '重設 Demo 資料？', message: 'Demo 帳號的資料會回到初始狀態。你自己註冊的帳號不受影響。', confirmText: '重設' })
  if (!ok) return
  mockServer().resetDemo()
  bump()
  toast.success('Demo 資料已重設')
  toolsOpen.value = false
}
async function resetAll() {
  const ok = await confirm({ title: '清除所有資料？', message: '這個瀏覽器裡的所有帳號與資料都會刪除（只影響你自己的瀏覽器）。', confirmText: '全部清除', danger: true })
  if (!ok) return
  mockServer().resetAll()
  await logout()
}
</script>

<template>
  <div class="flex min-h-screen flex-col pb-32 md:pb-0">
    <!-- Demo 提示 -->
    <div v-if="isMock" class="bg-forest-deep px-4 py-1.5 text-center text-xs text-on-dark md:pl-[280px]">
      Demo 版：還沒連後端，資料只存在<strong>你自己的瀏覽器</strong>裡。
      <button class="ml-1 text-coin underline" @click="toolsOpen = true">Demo 工具</button>
    </div>

    <!-- 桌面側欄 -->
    <aside class="notch fixed top-4 bottom-4 left-4 z-30 hidden w-[248px] flex-col border-[3px] border-forest-deep bg-forest shadow-[inset_0_0_0_3px_var(--color-forest-line)] md:flex">
      <NuxtLink to="/" class="flex flex-col items-center gap-3 px-5 pt-7 pb-6 text-on-dark">
        <PixelIcon name="logo" :size="60" />
        <span class="font-logo text-lg font-bold tracking-[0.2em] uppercase">MoneyMate</span>
      </NuxtLink>
      <nav class="flex flex-col gap-1.5 px-4">
        <NuxtLink
          v-for="n in NAV"
          :key="n.to"
          :to="n.to"
          class="flex items-center gap-3 border-[3px] px-3 py-2 text-[15px] font-black transition"
          :class="isActive(n.to) ? 'border-forest-deep bg-sprout text-forest-deep' : 'border-transparent text-on-dark hover:bg-forest-line/50'"
          :aria-current="isActive(n.to) ? 'page' : undefined"
        >
          <span v-if="isActive(n.to)" class="-mr-1 text-[10px]" aria-hidden="true">▶</span>
          <PixelIcon :name="n.icon" :size="24" :accent="isActive(n.to) ? '#fffdf6' : '#f2c230'" />
          {{ n.label }}
        </NuxtLink>
      </nav>
      <div class="mt-auto border-t-[3px] border-forest-line px-5 py-4 text-sm text-on-dark">
        <p class="truncate font-black">{{ displayName }}</p>
        <p class="truncate text-xs text-on-dark-soft">{{ me?.email }}</p>
        <div class="mt-2 flex gap-3 text-xs font-bold">
          <button v-if="isMock" class="text-on-dark-soft hover:text-on-dark" @click="toolsOpen = true">Demo 工具</button>
          <button class="text-on-dark-soft hover:text-on-dark" @click="logout">登出</button>
        </div>
      </div>
    </aside>

    <!-- 手機頂部 -->
    <header class="sticky top-0 z-30 flex items-center justify-between border-b-[3px] border-forest-deep bg-parchment/95 px-4 py-2.5 backdrop-blur md:hidden">
      <NuxtLink to="/" class="text-ink">
        <AppLogo :size="36" wordmark class="text-[15px] uppercase" />
      </NuxtLink>
      <div class="flex items-center gap-1">
        <NuxtLink to="/loans" class="px-2 py-1 text-sm font-black" :class="isActive('/loans') ? 'text-moss underline underline-offset-4' : 'text-ink-soft'">貸款</NuxtLink>
        <NuxtLink to="/goal" class="px-2 py-1 text-sm font-black" :class="isActive('/goal') ? 'text-moss underline underline-offset-4' : 'text-ink-soft'">目標</NuxtLink>
        <button class="px-2 py-1 text-ink-soft" aria-label="選單" @click="toolsOpen = true"><PixelIcon name="more" :size="22" /></button>
      </div>
    </header>

    <main ref="mainEl" class="relative flex-1 md:pl-[280px]">
      <!--
        背景漂浮的像素道具（裝飾，1024px 以上才顯示）。排在內容前面、沒有 z-index，所以一定在內容底下。
        main 至少跟視窗一樣高，資料少的頁面道具也會在畫面裡；內容區底部留了 112px，下方兩組不會壓到內容。
      -->
      <!-- 右上角：標題旁 -->
      <div class="pointer-events-none absolute top-4 right-[24%] hidden gap-10 opacity-60 lg:flex" aria-hidden="true">
        <PixelIcon name="gemSky" :size="56" class="animate-float" />
        <PixelIcon name="sparkle" :size="21" class="mt-12 animate-float [animation-delay:-3s]" />
        <PixelIcon name="coin" :size="36" class="animate-float [animation-delay:-6s]" />
      </div>
      <!-- 中間：60% 的高度（避開置中的空白狀態文字），水平在內容區中線左邊（右緣對齊內容區 42% 的位置）；內容碰到就淡出（見 checkMidDecor） -->
      <div
        ref="midDecorEl"
        class="pointer-events-none absolute top-[60%] right-[calc((100%-280px)*0.58)] hidden -translate-y-1/2 items-end gap-10 transition-opacity duration-500 lg:flex"
        :class="showMidDecor ? 'opacity-60' : 'opacity-0'"
        aria-hidden="true"
      >
        <PixelIcon name="gemGreen" :size="55" class="animate-float [animation-delay:-4s]" />
        <PixelIcon name="sparkle" :size="35" class="mb-14 animate-float [animation-delay:-7s]" />
        <PixelIcon name="heart" :size="45" class="-mb-5 animate-float [animation-delay:-1s]" />
      </div>
      <!-- 左下：側欄右邊 -->
      <div class="pointer-events-none absolute bottom-3 left-[304px] hidden items-end gap-10 opacity-60 lg:flex" aria-hidden="true">
        <PixelIcon name="coin" :size="60" class="animate-float [animation-delay:-8s]" />
        <PixelIcon name="gemRed" :size="44" class="mb-10 animate-float [animation-delay:-3s]" />
      </div>
      <!-- 右下：右緣離視窗 160px，跟右下角的「記一筆」（右邊 32px、寬 80px）至少隔 48px -->
      <div class="pointer-events-none absolute right-40 bottom-8 hidden items-end gap-10 opacity-60 lg:flex" aria-hidden="true">
        <PixelIcon name="sparkle" :size="21" class="mb-8 animate-float [animation-delay:-2s]" />
        <PixelIcon name="coin" :size="36" class="animate-float [animation-delay:-5s]" />
      </div>
      <div ref="pageEl" class="relative mx-auto max-w-6xl px-4 py-6 md:px-6 md:pt-8 md:pb-28">
        <slot />
      </div>
    </main>

    <!-- 手機底部導覽 -->
    <nav class="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 gap-1 border-t-4 border-forest-deep bg-forest px-2.5 pt-2.5 pb-[calc(env(safe-area-inset-bottom)+10px)] md:hidden">
      <NuxtLink
        v-for="n in MOBILE_NAV"
        :key="n.to"
        :to="n.to"
        class="flex flex-col items-center gap-1 border-[3px] py-1.5 text-xs font-black"
        :class="isActive(n.to) ? 'border-forest-deep bg-sprout text-forest-deep' : 'border-transparent text-on-dark'"
        :aria-current="isActive(n.to) ? 'page' : undefined"
      >
        <PixelIcon :name="n.icon" :size="24" :accent="isActive(n.to) ? '#fffdf6' : '#f2c230'" />{{ n.label }}
      </NuxtLink>
    </nav>

    <!-- 右下角「＋」快速記帳 -->
    <button
      class="notch fixed right-4 bottom-28 z-40 flex h-16 w-16 flex-col items-center justify-center gap-1 border-[3px] border-forest-deep bg-sprout text-forest-deep shadow-[inset_0_-5px_0_var(--color-moss)] transition hover:bg-sprout-hi active:translate-y-px md:right-8 md:bottom-8 md:h-20 md:w-20"
      aria-label="快速記帳"
      @click="quick.open()"
    >
      <PixelIcon name="plus" :size="21" />
      <span class="text-[11px] leading-none font-black" aria-hidden="true">記一筆</span>
    </button>

    <QuickAdd />

    <!-- Demo 工具／手機選單 -->
    <AppModal v-model:open="toolsOpen" title="選單">
      <div class="space-y-3 text-sm">
        <div class="border-[3px] border-dash bg-slate-50 p-3">
          <p class="font-black">{{ displayName }}</p>
          <p class="text-xs text-slate-500">{{ me?.email }}</p>
        </div>
        <NuxtLink to="/categories" class="flex items-center gap-2 border-[3px] border-dash p-3 font-black text-ink md:hidden" @click="toolsOpen = false">
          <PixelIcon name="tag" :size="18" />分類管理
        </NuxtLink>
        <template v-if="isMock">
          <p class="pt-2 text-xs font-black tracking-wide text-slate-400 uppercase">Demo 工具（只在 Demo 版出現）</p>
          <label class="flex cursor-pointer items-center justify-between border-[3px] border-dash p-3">
            <span>
              <span class="font-black">模擬儲存失敗</span>
              <span class="block text-xs text-slate-500">測試「儲存失敗時顯示錯誤、不假裝成功」（PRD §8）</span>
            </span>
            <input type="checkbox" class="h-5 w-5 accent-brand-700" :checked="failing" @change="toggleFail">
          </label>
          <AppButton variant="secondary" block @click="resetDemo">重設 Demo 帳號的資料</AppButton>
          <AppButton variant="ghost" block class="text-rose-600" @click="resetAll">清除這個瀏覽器的所有資料</AppButton>
        </template>
        <AppButton variant="secondary" block @click="logout">登出</AppButton>
      </div>
    </AppModal>
  </div>
</template>
