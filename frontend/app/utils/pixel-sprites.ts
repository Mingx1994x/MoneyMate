/**
 * 像素圖示（docs/design/design_pixel-theme.pen 的 Sprites；funnel 取自交易頁的「進階篩選」按鈕）。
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
} satisfies Record<string, PixelSprite>

export type PixelIconName = keyof typeof PIXEL_SPRITES
