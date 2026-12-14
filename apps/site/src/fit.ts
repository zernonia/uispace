// A block or template renders at a real 1280px desktop width and is scaled down to its box with
// a transform (not `zoom`: Safari lays out zoomed content at the zoomed size, so a page would
// switch to its phone layout and its text would spill out of its buttons). A transform doesn't
// change layout, so the frame's bottom margin gives back the height the scale took away: the box
// is exactly as tall, and scrolls exactly as far, as what shows.
export function fitDesktop(box: HTMLElement, frame: HTMLElement) {
  const fit = () => {
    frame.style.setProperty('--fit', String(Math.min(1, box.clientWidth / 1280)))
    // The scale actually applied (a phone stylesheet may switch it off).
    const k = Number.parseFloat(getComputedStyle(frame).scale) || 1
    const h = frame.offsetHeight
    // Something is drawn: the height kept free for it on a phone (--hm, site.css) can go.
    if (h > 80) box.dataset.drawn = ''
    frame.style.marginBottom = k < 1 ? `${-Math.floor(h * (1 - k))}px` : ''
    box.style.setProperty('--fit-h', `${Math.ceil(h * k)}px`)
  }
  fit()
  const ro = new ResizeObserver(fit)
  ro.observe(box)
  ro.observe(frame)
  return () => ro.disconnect()
}
