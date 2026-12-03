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
