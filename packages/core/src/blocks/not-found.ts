// A 404 page: big digits that lean toward the pointer, a search field and a few places to go.
import { store } from '../store'

export interface PageLink { id: string; label: string; text?: string }
type Options = { code?: string; title: string; subtitle?: string; links?: PageLink[]; placeholder?: string; onFind?: (e: { query: string }) => void; onNavigate?: (e: { id: string }) => void }

export function createNotFound(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let raf = 0
  const digits = (c: string) => (c ?? '404').split('').map((d, i) => ({ id: `${i}`, d, index: i }))
  const links = (l: PageLink[] | undefined) => (l ?? []).map((x) => ({ ...x, text: x.text ?? '' }))
  const s = store({ code: options.code ?? '404', digits: digits(options.code ?? '404'), title: options.title ?? '', subtitle: options.subtitle ?? '', links: links(options.links), placeholder: options.placeholder ?? 'Search the site' })
  const onMove = (e: PointerEvent) => {
    cancelAnimationFrame(raf)
    raf = requestAnimationFrame(() => {
      if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const r = root.getBoundingClientRect()
      root.style.setProperty('--px', `${((e.clientX - r.left) / r.width - 0.5) * 2}`)
      root.style.setProperty('--py', `${((e.clientY - r.top) / r.height - 0.5) * 2}`)
    })
  }
  const onLeave = () => {
    root?.style.setProperty('--px', '0')
    root?.style.setProperty('--py', '0')
  }
  const onSubmit = (e: Event) => {
    const form = e.target as HTMLElement
    if (form.dataset?.slot !== 'not-found-search') return
    e.preventDefault()
    const query = form.querySelector('input')?.value.trim() ?? ''
    if (query) opts.onFind?.({ query })
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('pointermove', onMove)
      el?.addEventListener('pointerleave', onLeave)
      el?.addEventListener('submit', onSubmit)
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    setCode: (v: string | undefined) => s.set({ code: v ?? '404', digits: digits(v ?? '404') }),
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setLinks: (v: PageLink[] | undefined) => s.set({ links: links(v) }),
    setPlaceholder: (v: string | undefined) => s.set({ placeholder: v ?? 'Search the site' }),
    navigate(id: string) {
      opts.onNavigate?.({ id })
    },
    destroy() {
      cancelAnimationFrame(raf)
      root?.removeEventListener('pointermove', onMove)
      root?.removeEventListener('pointerleave', onLeave)
      root?.removeEventListener('submit', onSubmit)
    },
  }
}
