/**
 * 手機上分類是一排可以左右滑的按鈕（記帳、帳單表單）。打開表單時把已選的分類捲到中間，
 * 編輯時才看得到選了哪一個。只改這一排的 scrollLeft，不會動到 Modal 本身的上下捲動；
 * 桌面是格狀排列、沒有橫向捲動，什麼都不做。
 */
export function revealSelectedChip(strip: HTMLElement | null | undefined) {
  if (!strip || strip.scrollWidth <= strip.clientWidth) return
  const on = strip.querySelector<HTMLElement>('[aria-pressed="true"]')
  if (!on) return
  const offset = on.getBoundingClientRect().left - strip.getBoundingClientRect().left
  strip.scrollLeft += offset - (strip.clientWidth - on.offsetWidth) / 2
}
