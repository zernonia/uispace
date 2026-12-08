// Shared by the blocks: mark a section `data-visible` once it scrolls into view, so the theme
// can play its entrance (staggered with --i on the children).
export function onVisible(el: HTMLElement | undefined, run: () => void, threshold = 0.2) {
  if (!el) return () => {}
  if (typeof IntersectionObserver === 'undefined') {
    run()
    return () => {}
  }
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      io.disconnect()
      run()
    }
  }, { threshold })
  io.observe(el)
  return () => io.disconnect()
}
