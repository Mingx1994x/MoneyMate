import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  // 純前端（SPA）：可直接放 GitHub Pages／Vercel 靜態網站；token 存 localStorage（PRD §19）
  ssr: false,

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    // 部署在網域根目錄（Vercel）不用設定；放在子路徑時用環境變數 NUXT_APP_BASE_URL 指定（建置時就要讀到，不能寫死）
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    head: {
      title: 'Money Mate',
      htmlAttrs: { lang: 'zh-Hant-TW' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cut' },
        { name: 'description', content: 'Money Mate：記帳＋理財＋懶人友善' },
        { name: 'theme-color', content: '#13402b' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: `${process.env.NUXT_APP_BASE_URL ?? '/'}favicon.svg` },
        // 像素風字型（main.css）：中文 Noto Sans TC、數字 Jersey 15、Logo Silkscreen
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Jersey+15&family=Noto+Sans+TC:wght@400;500;700;900&family=Silkscreen:wght@400;700&display=swap',
        },
      ],
    },
  },

  runtimeConfig: {
    public: {
      // 'http'：連 NestJS 後端（預設）；'mock'：瀏覽器內假後端，不用開後端
      // 部署時用 NUXT_PUBLIC_API_MODE、NUXT_PUBLIC_API_BASE 覆蓋
      apiMode: 'http',
      // 後端本機開發的 port 是 3001（backend/.env.example）；前端 nuxt dev 用 3000
      apiBase: 'http://localhost:3001/api/v1',
    },
  },

  // Nitro preset 不寫死（PRD §19）：Vercel 上自動偵測成 vercel，其他平台用環境變數 NITRO_PRESET 指定（例如 EC2 用 node_server）
  devtools: { enabled: false },
})
