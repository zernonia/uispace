// Inline citation: an answer whose [1] marks are small numbers in the sentence. Point at one, or
// tab to it, and a card shows the source and the line it came from. Neighbouring marks share the
// card, which slides across to the next instead of closing.
import { store } from '../store'
import { spring, type SpringRun } from '../physics'

export interface Citation { title: string; url: string; site?: string; quote?: string; image?: string; date?: string }
type Options = { text: string; sources: Citation[]; label?: string; onOpen?: (e: { index: number }) => void }

const host = (url: string) => { try { return new URL(url).hostname.replace(/^www\./, '') } catch { return url } }
const safe = (url: string) => (/^(https?:|\/|#)/.test(url) ? url : '#')

export function createInlineCitation(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let chip: HTMLElement | null = null
  let timer: ReturnType<typeof setTimeout> | undefined
  let box = { x: 0, y: 0 }
  let ride: SpringRun | undefined
  const parts = () => {
    const out: { id: string; text: string; cite: boolean; href: string; label: string; n: number }[] = []
    let at = 0
    const src = opts.text ?? ''
    for (const m of src.matchAll(/\s*\[(\d+(?:\s*,\s*\d+)*)\]/g)) {
      const nums = m[1].split(',').map(Number).filter((n) => opts.sources?.[n - 1])
      if (!nums.length) continue
      if (m.index > at) out.push({ id: `t${at}`, text: src.slice(at, m.index), cite: false, href: '', label: '', n: 0 })
      for (const n of nums) out.push({ id: `c${m.index}-${n}`, text: String(n), cite: true, href: safe(opts.sources[n - 1].url), label: `Source ${n}: ${opts.sources[n - 1].title}`, n })
      at = m.index + m[0].length
    }
    if (at < src.length) out.push({ id: `t${at}`, text: src.slice(at), cite: false, href: '', label: '', n: 0 })
    return out
  }
  const none = { title: '', url: '', site: '', quote: '', image: '', date: '', n: 0 }
  const s = store({ parts: parts(), label: options.label ?? 'Answer with sources', open: false, up: false, x: '0px', y: '0px', source: none, at: '' })
  const card = () => root?.querySelector<HTMLElement>('[data-slot="inline-citation-card"]') ?? null
  const place = () => {
    const el = card()
    if (!chip || !el) return
    const r = chip.getBoundingClientRect()
    const { offsetWidth: w, offsetHeight: h } = el
    // Above by default: below, it would cover the next number.
    const up = r.top > h + 16
    const x = Math.max(10, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 10))
    const y = up ? r.top - h - 8 : r.bottom + 8
    const from = box
    box = { x, y }
    s.set({ up, x: `${x}px`, y: `${y}px` })
    return { dx: from.x - x, dy: from.y - y }
  }
  const show = (el: HTMLElement) => {
    clearTimeout(timer)
    const n = Number(el.dataset.n)
    const src = opts.sources?.[n - 1]
    if (!src || (s.getState().open && chip === el)) return
    const was = s.getState().open
    chip = el
    s.set({ open: true, at: el.dataset.id!, source: { title: src.title, url: safe(src.url), site: src.site ?? host(src.url), quote: src.quote ?? '', image: src.image ?? '', date: src.date ?? '', n } })
    requestAnimationFrame(() => {
      const c = card()
      if (!c) return
      if (!c.matches(':popover-open')) c.showPopover?.()
      const move = place()
      // From one mark to the next the card travels.
      if (was && move) {
        ride?.stop()
        ride = spring(1, 0, 0, (k) => { c.style.translate = `${move.dx * k}px ${move.dy * k}px` }, { response: 0.32, damping: 0.86, el: c })
      }
    })
  }
  const hide = () => { clearTimeout(timer); chip = null; if (s.getState().open) s.set({ open: false, at: '' }) }
  const markOf = (e: Event) => (e.target as Element).closest?.<HTMLElement>('[data-slot="inline-citation-mark"]')
  const onOver = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return
    const el = markOf(e)
    clearTimeout(timer)
    if (el) timer = setTimeout(() => show(el), s.getState().open ? 40 : 160)
    else if (!(e.target as Element).closest('[data-slot="inline-citation-card"]') && s.getState().open) timer = setTimeout(hide, 180)
  }
  const onOut = (e: PointerEvent) => { if (!root?.contains(e.relatedTarget as Node)) { clearTimeout(timer); timer = setTimeout(hide, 180) } }
  const onFocus = (e: FocusEvent) => { const el = markOf(e); if (el?.matches(':focus-visible')) show(el) }
  const onBlur = (e: FocusEvent) => { if (!root?.contains(e.relatedTarget as Node)) hide() }
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && s.getState().open) { e.stopPropagation(); hide() } }
  // On a touch screen the first tap shows the card; its title is the link.
  const onClick = (e: MouseEvent) => {
    const el = markOf(e)
    if (el && (e as PointerEvent).pointerType === 'touch') { e.preventDefault(); if (chip === el) hide(); else show(el); return }
    const n = el ? Number(el.dataset.n) : (e.target as Element).closest('[data-slot="inline-citation-title"]') ? s.getState().source.n : 0
    if (n) opts.onOpen?.({ index: n - 1 })
  }
  const away = (e: PointerEvent) => { if (!root?.contains(e.target as Node)) hide() }
  const onScroll = () => { if (s.getState().open) place() }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('pointerover', onOver)
      el?.addEventListener('pointerout', onOut)
      el?.addEventListener('focusin', onFocus)
      el?.addEventListener('focusout', onBlur)
      el?.addEventListener('keydown', onKey)
      el?.addEventListener('click', onClick)
      addEventListener('pointerdown', away)
      addEventListener('scroll', onScroll, true)
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onOpen: next.onOpen ?? opts.onOpen } },
    setText(text: string) { opts = { ...opts, text }; s.set({ parts: parts() }) },
    setSources(sources: Citation[]) { opts = { ...opts, sources }; s.set({ parts: parts() }) },
    setLabel(label: string | undefined) { s.set({ label: label ?? 'Answer with sources' }) },
    destroy() {
      clearTimeout(timer)
      ride?.stop()
      root?.removeEventListener('pointerover', onOver)
      root?.removeEventListener('pointerout', onOut)
      root?.removeEventListener('focusin', onFocus)
      root?.removeEventListener('focusout', onBlur)
      root?.removeEventListener('keydown', onKey)
      root?.removeEventListener('click', onClick)
      removeEventListener('pointerdown', away)
      removeEventListener('scroll', onScroll, true)
    },
  }
}
