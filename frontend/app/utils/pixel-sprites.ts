/**
 * 像素圖示（docs/design/design_pixel-theme.pen 的 Sprites；logo 取自 Components 的 Logo Coin，funnel 取自交易頁的「進階篩選」按鈕）。
 * 每個圖示是幾層顏色的像素路徑；fill 寫 'currentColor' 的那層跟著文字顏色，'accent' 那層用 PixelIcon 的 accent（預設金幣色）。
 */
export type PixelLayer = { d: string; fill: string }
export type PixelSprite = { w: number; h: number; layers: PixelLayer[] }

const COIN = '#F2C230'

export const PIXEL_SPRITES = {
  coin: {
    w: 12,
    h: 12,
    layers: [
      { fill: '#7A4E0E', d: 'M3 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-7 1h1v1h-1z m1 0h1v1h-1z m7 0h1v1h-1z m1 0h1v1h-1z m-9 1h1v1h-1z m9 0h1v1h-1z m-10 1h1v1h-1z m11 0h1v1h-1z m-11 1h1v1h-1z m11 0h1v1h-1z m-11 1h1v1h-1z m11 0h1v1h-1z m-11 1h1v1h-1z m11 0h1v1h-1z m-11 1h1v1h-1z m11 0h1v1h-1z m-11 1h1v1h-1z m11 0h1v1h-1z m-10 1h1v1h-1z m9 0h1v1h-1z m-9 1h1v1h-1z m1 0h1v1h-1z m7 0h1v1h-1z m1 0h1v1h-1z m-7 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z' },
      { fill: COIN, d: 'M3 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-6 1h1v1h-1z m3 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-8 1h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-8 1h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-8 1h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-8 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-8 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-8 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-6 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z' },
      { fill: '#FFF2B0', d: 'M3 2h1v1h-1z m1 0h1v1h-1z m-2 1h1v1h-1z m0 1h1v1h-1z m0 1h1v1h-1z' },
      { fill: '#C98F1C', d: 'M6 3h1v1h-1z m4 0h1v1h-1z m-4 1h1v1h-1z m4 0h1v1h-1z m-4 1h1v1h-1z m4 0h1v1h-1z m-4 1h1v1h-1z m4 0h1v1h-1z m-4 1h1v1h-1z m4 0h1v1h-1z m-1 1h1v1h-1z m1 0h1v1h-1z m-1 1h1v1h-1z m-6 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z' },
    ],
  },
  // Logo：設計稿 Components 的 Logo Coin（coin-blank 加上 Press Start 2P 的「M」）。
  // M 的像素比金幣細一半，所以把金幣每格放大成 2×2，整張是 24×24；public/favicon.svg 是同一張圖
  logo: {
    w: 24,
    h: 24,
    layers: [
      { fill: '#7A4E0E', d: 'M6 0h12v1h-12z M6 1h12v1h-12z M2 2h4v1h-4z M18 2h4v1h-4z M2 3h4v1h-4z M18 3h4v1h-4z M2 4h2v1h-2z M20 4h2v1h-2z M2 5h2v1h-2z M20 5h2v1h-2z M0 6h2v1h-2z M22 6h2v1h-2z M0 7h2v1h-2z M22 7h2v1h-2z M0 8h2v1h-2z M8 8h2v1h-2z M13 8h2v1h-2z M22 8h2v1h-2z M0 9h2v1h-2z M8 9h3v1h-3z M12 9h3v1h-3z M22 9h2v1h-2z M0 10h2v1h-2z M8 10h7v1h-7z M22 10h2v1h-2z M0 11h2v1h-2z M8 11h2v1h-2z M11 11h1v1h-1z M13 11h2v1h-2z M22 11h2v1h-2z M0 12h2v1h-2z M8 12h2v1h-2z M11 12h1v1h-1z M13 12h2v1h-2z M22 12h2v1h-2z M0 13h2v1h-2z M8 13h2v1h-2z M13 13h2v1h-2z M22 13h2v1h-2z M0 14h2v1h-2z M8 14h2v1h-2z M13 14h2v1h-2z M22 14h2v1h-2z M0 15h2v1h-2z M22 15h2v1h-2z M0 16h2v1h-2z M22 16h2v1h-2z M0 17h2v1h-2z M22 17h2v1h-2z M2 18h2v1h-2z M20 18h2v1h-2z M2 19h2v1h-2z M20 19h2v1h-2z M2 20h4v1h-4z M18 20h4v1h-4z M2 21h4v1h-4z M18 21h4v1h-4z M6 22h12v1h-12z M6 23h12v1h-12z' },
      { fill: '#F2C230', d: 'M6 2h12v1h-12z M6 3h12v1h-12z M4 4h2v1h-2z M10 4h10v1h-10z M4 5h2v1h-2z M10 5h10v1h-10z M2 6h2v1h-2z M6 6h14v1h-14z M2 7h2v1h-2z M6 7h14v1h-14z M2 8h2v1h-2z M6 8h2v1h-2z M10 8h3v1h-3z M15 8h5v1h-5z M2 9h2v1h-2z M6 9h2v1h-2z M11 9h1v1h-1z M15 9h5v1h-5z M2 10h2v1h-2z M6 10h2v1h-2z M15 10h5v1h-5z M2 11h2v1h-2z M6 11h2v1h-2z M10 11h1v1h-1z M12 11h1v1h-1z M15 11h5v1h-5z M2 12h6v1h-6z M10 12h1v1h-1z M12 12h1v1h-1z M15 12h5v1h-5z M2 13h6v1h-6z M10 13h3v1h-3z M15 13h5v1h-5z M2 14h6v1h-6z M10 14h3v1h-3z M15 14h5v1h-5z M2 15h18v1h-18z M2 16h16v1h-16z M2 17h16v1h-16z M4 18h14v1h-14z M4 19h14v1h-14z' },
      { fill: '#FFF2B0', d: 'M6 4h4v1h-4z M6 5h4v1h-4z M4 6h2v1h-2z M4 7h2v1h-2z M4 8h2v1h-2z M4 9h2v1h-2z M4 10h2v1h-2z M4 11h2v1h-2z' },
      { fill: '#C98F1C', d: 'M20 6h2v1h-2z M20 7h2v1h-2z M20 8h2v1h-2z M20 9h2v1h-2z M20 10h2v1h-2z M20 11h2v1h-2z M20 12h2v1h-2z M20 13h2v1h-2z M20 14h2v1h-2z M20 15h2v1h-2z M18 16h4v1h-4z M18 17h4v1h-4z M18 18h2v1h-2z M18 19h2v1h-2z M6 20h12v1h-12z M6 21h12v1h-12z' },
    ],
  },
  home: {
    w: 9,
    h: 9,
    layers: [
      { fill: 'currentColor', d: 'M4 0h1v1h-1z m-1 1h1v1h-1z m2 0h1v1h-1z m-3 1h1v1h-1z m4 0h1v1h-1z m-5 1h1v1h-1z m6 0h1v1h-1z m-7 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-7 1h1v1h-1z m6 0h1v1h-1z m-6 1h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m3 0h1v1h-1z m-6 1h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m3 0h1v1h-1z m-6 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z' },
      { fill: 'accent', d: 'M4 1h1v1h-1z m-1 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-3 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z' },
    ],
  },
  swap: {
    w: 9,
    h: 9,
    layers: [
      { fill: 'currentColor', d: 'M2 0h1v1h-1z m-1 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-3 1h1v1h-1z m2 0h1v1h-1z m2 0h1v1h-1z m-2 1h1v1h-1z m0 1h1v1h-1z m0 1h1v1h-1z' },
      { fill: 'accent', d: 'M6 3h1v1h-1z m0 1h1v1h-1z m0 1h1v1h-1z m-2 1h1v1h-1z m2 0h1v1h-1z m2 0h1v1h-1z m-3 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-1 1h1v1h-1z' },
    ],
  },
  receipt: {
    w: 9,
    h: 9,
    layers: [
      { fill: 'currentColor', d: 'M1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-6 1h1v1h-1z m6 0h1v1h-1z m-6 1h1v1h-1z m6 0h1v1h-1z m-6 1h1v1h-1z m6 0h1v1h-1z m-6 1h1v1h-1z m6 0h1v1h-1z m-6 1h1v1h-1z m6 0h1v1h-1z m-6 1h1v1h-1z m6 0h1v1h-1z m-6 1h1v1h-1z m6 0h1v1h-1z m-6 1h1v1h-1z m2 0h1v1h-1z m2 0h1v1h-1z m2 0h1v1h-1z' },
      { fill: 'accent', d: 'M3 2h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-2 2h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-2 2h1v1h-1z' },
    ],
  },
  wallet: {
    w: 9,
    h: 9,
    layers: [
      { fill: 'currentColor', d: 'M1 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-6 1h1v1h-1z m7 0h1v1h-1z m-7 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-8 1h1v1h-1z m8 0h1v1h-1z m-8 1h1v1h-1z m5 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-8 1h1v1h-1z m5 0h1v1h-1z m3 0h1v1h-1z m-8 1h1v1h-1z m5 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-8 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z' },
      { fill: 'accent', d: 'M6 6h1v1h-1z m1 0h1v1h-1z' },
    ],
  },
  bank: {
    w: 9,
    h: 9,
    layers: [
      { fill: 'currentColor', d: 'M4 0h1v1h-1z m-2 1h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m-6 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-7 2h1v1h-1z m2 0h1v1h-1z m2 0h1v1h-1z m2 0h1v1h-1z m-6 1h1v1h-1z m2 0h1v1h-1z m2 0h1v1h-1z m2 0h1v1h-1z m-6 1h1v1h-1z m2 0h1v1h-1z m2 0h1v1h-1z m2 0h1v1h-1z m-7 2h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z' },
      { fill: 'accent', d: 'M4 1h1v1h-1z' },
    ],
  },
  flag: {
    w: 9,
    h: 9,
    layers: [
      { fill: 'currentColor', d: 'M1 0h1v1h-1z m0 1h1v1h-1z m0 1h1v1h-1z m0 1h1v1h-1z m0 1h1v1h-1z m0 1h1v1h-1z m0 1h1v1h-1z m0 1h1v1h-1z m-1 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z' },
      { fill: 'accent', d: 'M2 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-4 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-5 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z' },
    ],
  },
  // 目標頁里程碑：還沒到的站（鎖頭）、終點（城堡）；設計稿 Components 的 lock、castle，跟著文字顏色
  lock: {
    w: 7,
    h: 7,
    layers: [{ fill: 'currentColor', d: 'M2 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-3 1h1v1h-1z m4 0h1v1h-1z m-4 1h1v1h-1z m4 0h1v1h-1z m-5 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-6 1h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m-6 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-6 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z' }],
  },
  castle: {
    w: 9,
    h: 7,
    layers: [{ fill: 'currentColor', d: 'M0 0h1v1h-1z m2 0h1v1h-1z m2 0h1v1h-1z m2 0h1v1h-1z m2 0h1v1h-1z m-8 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-7 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-6 1h1v1h-1z m1 0h1v1h-1z m4 0h1v1h-1z m1 0h1v1h-1z m-6 1h1v1h-1z m1 0h1v1h-1z m4 0h1v1h-1z m1 0h1v1h-1z m-6 1h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m-6 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z' }],
  },
  more: {
    w: 9,
    h: 9,
    layers: [{ fill: 'currentColor', d: 'M0 3h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m-7 1h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z' }],
  },
  chart: {
    w: 9,
    h: 9,
    layers: [{ fill: 'currentColor', d: 'M6 1h1v1h-1z m1 0h1v1h-1z m-1 1h1v1h-1z m1 0h1v1h-1z m-4 1h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m-4 1h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m-7 1h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m-7 1h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m-7 1h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m-7 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z' }],
  },
  card: {
    w: 11,
    h: 7,
    layers: [
      { fill: 'currentColor', d: 'M0 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-10 1h1v1h-1z m10 0h1v1h-1z m-10 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-10 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-10 1h1v1h-1z m10 0h1v1h-1z m-10 1h1v1h-1z m10 0h1v1h-1z m-10 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z' },
      { fill: 'accent', d: 'M2 5h1v1h-1z m1 0h1v1h-1z' },
    ],
  },
  chest: {
    w: 11,
    h: 7,
    layers: [
      { fill: '#7A4E0E', d: 'M2 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-7 1h1v1h-1z m8 0h1v1h-1z m-9 1h1v1h-1z m10 0h1v1h-1z m-10 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-10 1h1v1h-1z m10 0h1v1h-1z m-10 1h1v1h-1z m10 0h1v1h-1z m-10 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z' },
      { fill: '#C98F1C', d: 'M2 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-7 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-8 2h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-8 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z' },
      { fill: COIN, d: 'M5 3h1v1h-1z m0 1h1v1h-1z' },
    ],
  },
  plus: {
    w: 7,
    h: 7,
    layers: [{ fill: 'currentColor', d: 'M2 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-2 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-4 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-6 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-6 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-4 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-2 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z' }],
  },
  heart: {
    w: 9,
    h: 8,
    layers: [
      { fill: '#0C2A1C', d: 'M1 0h1v1h-1z m1 0h1v1h-1z m4 0h1v1h-1z m1 0h1v1h-1z m-7 1h1v1h-1z m3 0h1v1h-1z m2 0h1v1h-1z m3 0h1v1h-1z m-8 1h1v1h-1z m4 0h1v1h-1z m4 0h1v1h-1z m-8 1h1v1h-1z m8 0h1v1h-1z m-7 1h1v1h-1z m6 0h1v1h-1z m-5 1h1v1h-1z m4 0h1v1h-1z m-3 1h1v1h-1z m2 0h1v1h-1z m-1 1h1v1h-1z' },
      { fill: '#D23B2E', d: 'M1 1h1v1h-1z m1 0h1v1h-1z m4 0h1v1h-1z m1 0h1v1h-1z m-6 1h1v1h-1z m2 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-6 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-5 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-3 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-1 1h1v1h-1z' },
      { fill: '#FFB3A8', d: 'M2 2h1v1h-1z' },
    ],
  },
  hourglass: {
    w: 7,
    h: 9,
    layers: [
      { fill: COIN, d: 'M0 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-5 1h1v1h-1z m4 0h1v1h-1z m-4 1h1v1h-1z m4 0h1v1h-1z m-3 1h1v1h-1z m2 0h1v1h-1z m-1 1h1v1h-1z m-1 1h1v1h-1z m2 0h1v1h-1z m-3 1h1v1h-1z m4 0h1v1h-1z m-4 1h1v1h-1z m4 0h1v1h-1z m-5 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z' },
      { fill: '#FFE08A', d: 'M2 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-2 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-1 1h1v1h-1z m0 3h1v1h-1z m-1 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z' },
    ],
  },
  check: {
    w: 10,
    h: 8,
    layers: [{ fill: 'currentColor', d: 'M9 0h1v1h-1z m-1 1h1v1h-1z m1 0h1v1h-1z m-2 1h1v1h-1z m1 0h1v1h-1z m-8 1h1v1h-1z m6 0h1v1h-1z m1 0h1v1h-1z m-7 1h1v1h-1z m1 0h1v1h-1z m4 0h1v1h-1z m1 0h1v1h-1z m-5 1h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m1 0h1v1h-1z m-3 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-1 1h1v1h-1z' }],
  },
  clock: {
    w: 9,
    h: 9,
    layers: [{ fill: 'currentColor', d: 'M2 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-5 1h1v1h-1z m6 0h1v1h-1z m-7 1h1v1h-1z m4 0h1v1h-1z m4 0h1v1h-1z m-8 1h1v1h-1z m4 0h1v1h-1z m4 0h1v1h-1z m-8 1h1v1h-1z m4 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m2 0h1v1h-1z m-8 1h1v1h-1z m8 0h1v1h-1z m-8 1h1v1h-1z m8 0h1v1h-1z m-7 1h1v1h-1z m6 0h1v1h-1z m-5 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z' }],
  },
  sparkle: {
    w: 7,
    h: 7,
    layers: [{ fill: COIN, d: 'M3 0h1v1h-1z m0 1h1v1h-1z m-1 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-4 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-4 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-1 1h1v1h-1z m0 1h1v1h-1z' }],
  },
  funnel: {
    w: 12,
    h: 11,
    layers: [{ fill: 'currentColor', d: 'M0 0h12v2h-12z m2 2h8v2h-8z m2 2h4v2h-4z m1 2h2v5h-2z' }],
  },
  // 分類圖示（utils/labels.ts 的 CATEGORY_ICON）：一律 9×9、外框跟著文字顏色、填色用 accent；
  // shield、basket、car 照設計稿 Sprites 的 shield-27、basket-30、bill-car 縮成 9×9，tag 給沒有對應圖示的分類
  briefcase: {
    w: 9,
    h: 9,
    layers: [
      { fill: 'currentColor', d: 'M3 0h3v1h-3z M2 1h1v1h-1z M6 1h1v1h-1z M0 2h9v1h-9z M0 3h1v1h-1z M8 3h1v1h-1z M0 4h1v1h-1z M8 4h1v1h-1z M0 5h3v1h-3z M6 5h3v1h-3z M0 6h1v1h-1z M8 6h1v1h-1z M0 7h1v1h-1z M8 7h1v1h-1z M0 8h9v1h-9z' },
      { fill: 'accent', d: 'M3 5h3v1h-3z' },
    ],
  },
  gift: {
    w: 9,
    h: 9,
    layers: [
      { fill: 'currentColor', d: 'M1 0h2v1h-2z M6 0h2v1h-2z M0 1h1v1h-1z M3 1h1v1h-1z M5 1h1v1h-1z M8 1h1v1h-1z M0 2h9v1h-9z M0 3h1v1h-1z M8 3h1v1h-1z M0 4h9v1h-9z M1 5h1v1h-1z M7 5h1v1h-1z M1 6h1v1h-1z M7 6h1v1h-1z M1 7h1v1h-1z M7 7h1v1h-1z M1 8h7v1h-7z' },
      { fill: 'accent', d: 'M4 1h1v1h-1z M4 3h1v1h-1z M4 5h1v1h-1z M4 6h1v1h-1z M4 7h1v1h-1z' },
    ],
  },
  bowl: {
    w: 9,
    h: 9,
    layers: [
      { fill: 'currentColor', d: 'M3 1h3v1h-3z M1 2h2v1h-2z M6 2h2v1h-2z M0 3h9v1h-9z M0 4h1v1h-1z M8 4h1v1h-1z M0 5h1v1h-1z M8 5h1v1h-1z M1 6h1v1h-1z M7 6h1v1h-1z M2 7h5v1h-5z M3 8h3v1h-3z' },
      { fill: 'accent', d: 'M1 4h7v1h-7z M1 5h7v1h-7z M2 6h5v1h-5z' },
    ],
  },
  car: {
    w: 9,
    h: 9,
    layers: [
      { fill: 'currentColor', d: 'M2 0h5v1h-5z M1 1h1v1h-1z M4 1h1v1h-1z M7 1h1v1h-1z M0 2h1v1h-1z M4 2h1v1h-1z M8 2h1v1h-1z M0 3h9v1h-9z M0 4h1v1h-1z M8 4h1v1h-1z M0 5h9v1h-9z M1 6h2v1h-2z M6 6h2v1h-2z M1 7h2v1h-2z M6 7h2v1h-2z' },
      { fill: 'accent', d: 'M1 4h7v1h-7z' },
    ],
  },
  basket: {
    w: 9,
    h: 9,
    layers: [
      { fill: 'currentColor', d: 'M3 0h3v1h-3z M2 1h1v1h-1z M6 1h1v1h-1z M1 2h1v1h-1z M7 2h1v1h-1z M0 3h9v1h-9z M0 4h1v1h-1z M8 4h1v1h-1z M1 5h1v1h-1z M7 5h1v1h-1z M1 6h1v1h-1z M7 6h1v1h-1z M1 7h1v1h-1z M7 7h1v1h-1z M2 8h5v1h-5z' },
      { fill: 'accent', d: 'M1 4h7v1h-7z M2 5h1v1h-1z M4 5h1v1h-1z M6 5h1v1h-1z M2 6h5v1h-5z M2 7h1v1h-1z M4 7h1v1h-1z M6 7h1v1h-1z' },
    ],
  },
  shield: {
    w: 9,
    h: 9,
    layers: [
      { fill: 'currentColor', d: 'M0 0h9v1h-9z M0 1h1v1h-1z M8 1h1v1h-1z M0 2h1v1h-1z M8 2h1v1h-1z M0 3h1v1h-1z M8 3h1v1h-1z M0 4h1v1h-1z M8 4h1v1h-1z M1 5h1v1h-1z M7 5h1v1h-1z M2 6h1v1h-1z M6 6h1v1h-1z M3 7h1v1h-1z M5 7h1v1h-1z M4 8h1v1h-1z' },
      { fill: 'accent', d: 'M1 1h7v1h-7z M1 2h5v1h-5z M7 2h1v1h-1z M1 3h4v1h-4z M6 3h2v1h-2z M1 4h1v1h-1z M3 4h1v1h-1z M5 4h3v1h-3z M2 5h1v1h-1z M4 5h3v1h-3z M3 6h3v1h-3z M4 7h1v1h-1z' },
    ],
  },
  tv: {
    w: 9,
    h: 9,
    layers: [
      { fill: 'currentColor', d: 'M2 0h1v1h-1z M6 0h1v1h-1z M3 1h1v1h-1z M5 1h1v1h-1z M0 2h9v1h-9z M0 3h1v1h-1z M8 3h1v1h-1z M0 4h1v1h-1z M4 4h1v1h-1z M8 4h1v1h-1z M0 5h1v1h-1z M4 5h2v1h-2z M8 5h1v1h-1z M0 6h1v1h-1z M4 6h1v1h-1z M8 6h1v1h-1z M0 7h1v1h-1z M8 7h1v1h-1z M0 8h9v1h-9z' },
      { fill: 'accent', d: 'M1 3h7v1h-7z M1 4h3v1h-3z M5 4h3v1h-3z M1 5h3v1h-3z M6 5h2v1h-2z M1 6h3v1h-3z M5 6h3v1h-3z M1 7h7v1h-7z' },
    ],
  },
  box: {
    w: 9,
    h: 9,
    layers: [
      { fill: 'currentColor', d: 'M3 0h6v1h-6z M2 1h1v1h-1z M7 1h2v1h-2z M1 2h1v1h-1z M6 2h1v1h-1z M8 2h1v1h-1z M0 3h6v1h-6z M8 3h1v1h-1z M0 4h1v1h-1z M5 4h1v1h-1z M8 4h1v1h-1z M0 5h1v1h-1z M5 5h1v1h-1z M8 5h1v1h-1z M0 6h1v1h-1z M5 6h1v1h-1z M7 6h1v1h-1z M0 7h1v1h-1z M5 7h2v1h-2z M0 8h6v1h-6z' },
      { fill: 'accent', d: 'M3 1h4v1h-4z M2 2h4v1h-4z' },
    ],
  },
  tag: {
    w: 9,
    h: 9,
    layers: [
      { fill: 'currentColor', d: 'M3 1h6v1h-6z M2 2h1v1h-1z M8 2h1v1h-1z M1 3h1v1h-1z M8 3h1v1h-1z M0 4h1v1h-1z M8 4h1v1h-1z M1 5h1v1h-1z M8 5h1v1h-1z M2 6h1v1h-1z M8 6h1v1h-1z M3 7h6v1h-6z' },
      { fill: 'accent', d: 'M3 2h5v1h-5z M2 3h1v1h-1z M4 3h4v1h-4z M1 4h7v1h-7z M2 5h6v1h-6z M3 6h5v1h-5z' },
    ],
  },
  gemGreen: {
    w: 11,
    h: 10,
    layers: [
      { fill: '#0C2A1C', d: 'M4 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-3 1h1v1h-1z m4 0h1v1h-1z m-5 1h1v1h-1z m6 0h1v1h-1z m-7 1h1v1h-1z m8 0h1v1h-1z m-9 1h1v1h-1z m10 0h1v1h-1z m-9 1h1v1h-1z m8 0h1v1h-1z m-7 1h1v1h-1z m6 0h1v1h-1z m-5 1h1v1h-1z m4 0h1v1h-1z m-3 1h1v1h-1z m2 0h1v1h-1z m-1 1h1v1h-1z' },
      { fill: '#E9FBE6', d: 'M4 1h1v1h-1z m1 0h1v1h-1z m-2 1h1v1h-1z m-1 1h1v1h-1z' },
      { fill: '#8BD48F', d: 'M6 1h1v1h-1z m-2 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-4 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-7 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-6 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-4 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-2 1h1v1h-1z m1 0h1v1h-1z' },
      { fill: '#2F7A4A', d: 'M9 4h1v1h-1z m-1 1h1v1h-1z m-1 1h1v1h-1z m-1 1h1v1h-1z m-1 1h1v1h-1z' },
    ],
  },
  gemSky: {
    w: 11,
    h: 10,
    layers: [
      { fill: '#24527A', d: 'M4 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-3 1h1v1h-1z m4 0h1v1h-1z m-5 1h1v1h-1z m6 0h1v1h-1z m-7 1h1v1h-1z m8 0h1v1h-1z m-9 1h1v1h-1z m10 0h1v1h-1z m-9 1h1v1h-1z m8 0h1v1h-1z m-7 1h1v1h-1z m6 0h1v1h-1z m-5 1h1v1h-1z m4 0h1v1h-1z m-3 1h1v1h-1z m2 0h1v1h-1z m-1 1h1v1h-1z' },
      { fill: '#E6F6FF', d: 'M4 1h1v1h-1z m1 0h1v1h-1z m-2 1h1v1h-1z m-1 1h1v1h-1z' },
      { fill: '#6FB6E6', d: 'M6 1h1v1h-1z m-2 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-4 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-7 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-6 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-4 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-2 1h1v1h-1z m1 0h1v1h-1z' },
      { fill: '#3E86BD', d: 'M9 4h1v1h-1z m-1 1h1v1h-1z m-1 1h1v1h-1z m-1 1h1v1h-1z m-1 1h1v1h-1z' },
    ],
  },
  // 紅寶石：形狀同 gemSky，顏色用番茄紅系（外框取自設計稿 basket-30），版型下方的漂浮道具用
  gemRed: {
    w: 11,
    h: 10,
    layers: [
      { fill: '#7A1C14', d: 'M4 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-3 1h1v1h-1z m4 0h1v1h-1z m-5 1h1v1h-1z m6 0h1v1h-1z m-7 1h1v1h-1z m8 0h1v1h-1z m-9 1h1v1h-1z m10 0h1v1h-1z m-9 1h1v1h-1z m8 0h1v1h-1z m-7 1h1v1h-1z m6 0h1v1h-1z m-5 1h1v1h-1z m4 0h1v1h-1z m-3 1h1v1h-1z m2 0h1v1h-1z m-1 1h1v1h-1z' },
      { fill: '#FDEEEA', d: 'M4 1h1v1h-1z m1 0h1v1h-1z m-2 1h1v1h-1z m-1 1h1v1h-1z' },
      { fill: '#E0685A', d: 'M6 1h1v1h-1z m-2 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-4 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-7 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-6 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-4 1h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m1 0h1v1h-1z m-2 1h1v1h-1z m1 0h1v1h-1z' },
      { fill: '#C0342A', d: 'M9 4h1v1h-1z m-1 1h1v1h-1z m-1 1h1v1h-1z m-1 1h1v1h-1z m-1 1h1v1h-1z' },
    ],
  },
} satisfies Record<string, PixelSprite>

export type PixelIconName = keyof typeof PIXEL_SPRITES
