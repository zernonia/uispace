// Blocks and templates render at their stage's own width, at 1:1: never scaled down (scaled text
// reads too small). The stage grows to the block's height; this only marks it drawn, so the
// shape kept for it before it draws (--ar, and --hm on a phone: site.css) can go.
export function fitDesktop(box: HTMLElement, frame: HTMLElement) {
  const fit = () => {
    if (frame.offsetHeight > 80) box.dataset.drawn = ''
  }
  fit()
  const ro = new ResizeObserver(fit)
  ro.observe(frame)
  return () => ro.disconnect()
}
