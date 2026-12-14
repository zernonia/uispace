// The live cards on the Utilities pages (the overview and each utility's own): each runs the real source from @uispace/core/utils.
import {
  createMagicKeys, bindHotkey, formatCombo, createPointer, createIdle, createElementSize, createScroll, createBreakpoints,
  createSpring, createInertia, createParallax, createClipboard, createStoredValue, createTimeAgo,
  createIntersection, createMediaQuery, createReducedMotion, createDark, createNow, createFocusTrap,
} from '@uispace/core/utils'

export function mountUtilities(root: HTMLElement): () => void {
  const stops: (() => void)[] = []
  const card = (name: string) => root.querySelector<HTMLElement>(`[data-ut="${name}"]`)
  const q = <E extends HTMLElement = HTMLElement>(c: HTMLElement, sel: string) => c.querySelector<E>(sel)!

  const keys = card('keys')
  if (keys) {
    const out = q(keys, '[data-ut-out]')
    stops.push(createMagicKeys().subscribe((s) => {
      out.innerHTML = s.pressed.length ? s.pressed.map((k) => `<kbd data-slot="kbd">${formatCombo(k)}</kbd>`).join('<i>+</i>') : '<span class="ut-hint">Hold a few keys…</span>'
    }))
  }

  const hotkey = card('hotkey')
  if (hotkey) {
    const out = q(hotkey, '[data-ut-out]')
    q(hotkey, '[data-ut-combo]').textContent = formatCombo('mod+k')
    let n = 0
    // The site's own ⌘K focuses search; this card only counts, so it doesn't prevent that.
    stops.push(bindHotkey('mod+k', () => {
      out.textContent = String(++n)
      hotkey.animate([{ scale: 1 }, { scale: 1.04 }, { scale: 1 }], { duration: 260, easing: 'ease-out' })
    }, { preventDefault: false, inInputs: true }))
  }

  const pointer = card('pointer')
  if (pointer) {
    const pad = q(pointer, '[data-ut-target]'), out = q(pointer, '[data-ut-out]')
    stops.push(createPointer({ target: pad }).subscribe((s) => {
      if (!s.inside) return
      pad.style.setProperty('--x', `${s.elementX}px`)
      pad.style.setProperty('--y', `${s.elementY}px`)
      out.textContent = `${Math.round(s.elementX)}, ${Math.round(s.elementY)} · ${s.kind}${s.pressed ? ' · down' : ''}`
    }))
  }

  const idle = card('idle')
  if (idle) {
    const out = q(idle, '[data-ut-out]')
    stops.push(createIdle({ timeout: 5000 }).subscribe((s) => {
      out.textContent = s.idle ? 'Idle' : 'Active'
      out.toggleAttribute('data-idle', s.idle)
    }))
  }

  const size = card('size')
  if (size) {
    const box = q(size, '[data-ut-target]'), out = q(size, '[data-ut-out]')
    stops.push(createElementSize(box).subscribe((s) => (out.textContent = `${Math.round(s.width)} × ${Math.round(s.height)}`)))
  }

  const scroll = card('scroll')
  if (scroll) {
    const list = q(scroll, '[data-ut-target]'), bar = q(scroll, '[data-ut-bar]'), out = q(scroll, '[data-ut-out]')
    stops.push(createScroll(list).subscribe((s) => {
      bar.style.width = `${s.progress * 100}%`
      out.textContent = `${Math.round(s.progress * 100)}%${s.directionY ? ` · ${s.directionY}` : ''}${s.arrived.bottom ? ' · end' : ''}`
    }))
  }

  const bps = card('breakpoints')
  if (bps) {
    const chips = [...bps.querySelectorAll<HTMLElement>('[data-bp]')]
    stops.push(createBreakpoints().subscribe((s) => chips.forEach((c) => {
      c.toggleAttribute('data-on', !!s.up[c.dataset.bp as keyof typeof s.up])
      c.toggleAttribute('data-current', s.current === c.dataset.bp)
    })))
  }

  const spring = card('spring')
  if (spring) {
    const track = q(spring, '[data-ut-target]'), ball = q(spring, '.ut-ball')
    const s = createSpring(0, { response: 0.5, damping: 0.6 })
    stops.push(s.subscribe((v) => ball.style.setProperty('--x', `${v.value}px`)))
    const click = (e: PointerEvent) => {
      const r = track.getBoundingClientRect()
      s.set(Math.max(0, Math.min(r.width - 28, e.clientX - r.left - 14)))
    }
    track.addEventListener('pointerdown', click)
    stops.push(() => track.removeEventListener('pointerdown', click))
  }

  const inertia = card('inertia')
  if (inertia) {
    const puck = q(inertia, '[data-ut-target]'), arena = puck.parentElement!
    const r = arena.getBoundingClientRect(), pr = puck.getBoundingClientRect()
    const half = { x: (r.width - pr.width) / 2, y: (r.height - pr.height) / 2 }
    const src = createInertia(puck, { bounds: { left: -half.x, right: half.x, top: -half.y, bottom: half.y } })
    stops.push(src.subscribe((s) => {
      puck.style.translate = `${s.x}px ${s.y}px`
      puck.toggleAttribute('data-dragging', s.dragging)
    }))
  }

  const parallax = card('parallax')
  if (parallax) {
    const el = q(parallax, '[data-ut-target]')
    stops.push(createParallax(el).subscribe((s) => {
      el.style.setProperty('--px', s.x.toFixed(3))
      el.style.setProperty('--py', s.y.toFixed(3))
    }))
  }

  const copy = card('clipboard')
  if (copy) {
    const btn = q<HTMLButtonElement>(copy, '[data-ut-btn]'), text = q(copy, 'code').textContent ?? ''
    const src = createClipboard({ timeout: 1400 })
    stops.push(src.subscribe((s) => { btn.textContent = s.copied ? 'Copied' : 'Copy'; btn.toggleAttribute('data-copied', s.copied) }))
    btn.onclick = () => void src.copy(text)
  }

  const store = card('storage')
  if (store) {
    const btn = q<HTMLButtonElement>(store, '[data-ut-btn]'), out = q(store, '[data-ut-out]')
    const likes = createStoredValue('us-docs-likes', 0)
    stops.push(likes.subscribe((n) => (out.textContent = String(n))))
    btn.onclick = () => likes.set((n) => n + 1)
  }

  const ago = card('timeago')
  if (ago) {
    const out = q(ago, '[data-ut-out]')
    stops.push(createTimeAgo(Date.now()).subscribe((t) => (out.textContent = t)))
  }

  const io = card('intersection')
  if (io) {
    const root = q(io, '[data-ut-root]'), target = q(io, '[data-ut-target]'), out = q(io, '[data-ut-out]')
    stops.push(createIntersection(target, { root, threshold: [0, 0.25, 0.5, 0.75, 1] }).subscribe((s) => {
      out.textContent = `${s.visible ? 'On screen' : 'Off screen'} · ${Math.round(s.ratio * 100)}%`
      target.toggleAttribute('data-on', s.visible)
    }))
  }

  const mq = card('mediaquery')
  if (mq) {
    for (const li of mq.querySelectorAll<HTMLElement>('[data-mq]')) {
      const b = li.querySelector('b')!
      stops.push(createMediaQuery(li.dataset.mq!).subscribe((on) => { b.textContent = on ? 'yes' : 'no'; li.toggleAttribute('data-on', on) }))
    }
  }

  const rm = card('reducedmotion')
  if (rm) {
    const out = q(rm, '[data-ut-out]'), dot = q(rm, '[data-ut-target]')
    stops.push(createReducedMotion().subscribe((reduced) => {
      out.textContent = reduced ? 'Reduced motion' : 'Full motion'
      out.toggleAttribute('data-idle', reduced)
      dot.toggleAttribute('data-reduced', reduced)
    }))
  }

  const dark = card('dark')
  if (dark) {
    // Its own little preview, saved nowhere: the page's theme stays as it is.
    const preview = q(dark, '[data-ut-target]')
    const src = createDark({ target: preview, storageKey: false })
    const pick = [...dark.querySelectorAll<HTMLButtonElement>('[data-scheme]')]
    stops.push(src.subscribe((s) => pick.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.scheme === s.scheme)))))
    pick.forEach((b) => (b.onclick = () => src.set(b.dataset.scheme as 'light' | 'dark' | 'system')))
  }

  const now = card('now')
  if (now) {
    const out = q(now, '[data-ut-out]')
    stops.push(createNow().subscribe((d) => (out.textContent = d.getTime() ? d.toLocaleTimeString() : '--:--:--')))
  }

  const trap = card('focustrap')
  if (trap) {
    const box = q(trap, '[data-ut-target]'), out = q(trap, '[data-ut-out]')
    const src = createFocusTrap(box, { initialFocus: 'input' })
    stops.push(src.subscribe((s) => {
      out.textContent = s.active ? 'Tab stays inside the box · Escape lets go' : 'Tab moves freely'
      box.toggleAttribute('data-on', s.active)
    }))
    q(trap, '[data-ut-on]').onclick = () => src.activate()
    q(trap, '[data-ut-off]').onclick = () => src.deactivate()
    stops.push(() => src.deactivate())
  }

  return () => stops.forEach((s) => s())
}
