// The Polish page's comparison: two live screens on top of each other, the first cut off at the
// handle. Each side keeps its own pointer and keyboard, so both can be used.
export function mountPolish(view: HTMLElement) {
  const root = view.querySelector<HTMLElement>('[data-pol]')!
  const stage = root.querySelector<HTMLElement>('.pol-stage')!
  const handle = root.querySelector<HTMLElement>('.pol-handle')!
  const before = root.querySelector<HTMLIFrameElement>('[data-pol-before]')!
  const after = root.querySelector<HTMLIFrameElement>('[data-pol-after]')!
  const [screens, show] = [...root.querySelectorAll<HTMLElement & { value: string | null }>('ui-segmented-control')]

  let x = 50
  const set = (to: number, glide = false) => {
    x = Math.min(100, Math.max(0, to))
    root.toggleAttribute('data-glide', glide)
    root.style.setProperty('--x', `${x}%`)
    handle.setAttribute('aria-valuenow', String(Math.round(x)))
    // What is hidden can't be tabbed to.
    before.inert = x === 0
    after.inert = x === 100
    const now = x === 0 ? 'after' : x === 100 ? 'before' : 'both'
    if (show.value !== now) show.value = now
  }
  show.addEventListener('valuechange', (e) => {
    const value = (e as CustomEvent<{ value: string }>).detail.value
    const now = x === 0 ? 'after' : x === 100 ? 'before' : 'both'
    if (value !== now) set({ before: 100, both: 50, after: 0 }[value] ?? 50, true)
  })
  screens.addEventListener('valuechange', (e) => {
    const value = (e as CustomEvent<{ value: string }>).detail.value
    root.dataset.screen = value
    const name = screens.querySelector(`[data-pol-screen="${value}"]`)?.textContent ?? ''
    for (const [f, side] of [[before, 'before'], [after, 'after']] as const) {
      f.title = `${name}, ${side}`
      // Not a step in the browser's history: Back leaves the page, not the screen.
      f.contentWindow?.location.replace(`/polish/${value}/${side}.html`)
    }
    for (const part of view.querySelectorAll<HTMLElement>('[data-pol-for]')) part.hidden = part.dataset.polFor !== value
  })

  handle.addEventListener('pointerdown', (e) => {
    if (e.button) return
    e.preventDefault()
    handle.focus({ focusVisible: false } as FocusOptions)
    handle.setPointerCapture(e.pointerId)
    root.dataset.drag = ''
    const box = stage.getBoundingClientRect()
    const grip = e.clientX - (box.left + (box.width * x) / 100)
    const move = (m: PointerEvent) => set(((m.clientX - grip - box.left) / box.width) * 100)
    const up = () => { delete root.dataset.drag; handle.removeEventListener('pointermove', move) }
    handle.addEventListener('pointermove', move)
    handle.addEventListener('lostpointercapture', up, { once: true })
  })
  handle.addEventListener('keydown', (e) => {
    const to = { ArrowLeft: x - 5, ArrowRight: x + 5, PageDown: x - 20, PageUp: x + 20, Home: 0, End: 100 }[e.key]
    if (to === undefined) return
    e.preventDefault()
    set(to, true)
  })

  // The two screens scroll as one.
  for (const [a, b] of [[before, after], [after, before]]) {
    const wire = () => a.contentWindow?.addEventListener('scroll', () => { const y = a.contentWindow!.scrollY; if (b.contentWindow && Math.abs(b.contentWindow.scrollY - y) > 1) b.contentWindow.scrollTo(0, y) }, { passive: true })
    a.addEventListener('load', wire)
    if (a.contentDocument?.readyState === 'complete') wire()
  }
}
