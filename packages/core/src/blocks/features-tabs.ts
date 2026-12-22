// Features as tabs: a list of features on one side and a preview of the chosen one on the
// other. It moves on by itself, a bar filling under the current tab, and pauses while the
// pointer or focus is inside.
import { store } from '../store'
import { onVisible } from './reveal'

export interface FeatureTab { id: string; title: string; text: string; icon?: string; points?: string[]; /** A picture of it, in place of the drawing. */ image?: string }
type Options = { title: string; subtitle?: string; items: FeatureTab[]; interval?: number }

export function createFeaturesTabs(options: Options) {
  let opts = options
  let items = options.items ?? []
  let active = items[0]?.id ?? ''
  let root: HTMLElement | undefined
  let timer: ReturnType<typeof setTimeout> | undefined
  let startedAt = 0
  let remaining = 0
  let paused = false
  let stop = () => {}
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  const view = () => items.map((t, index) => ({ ...t, image: t.image ?? '', icon: t.icon ?? t.title[0], index, active: t.id === active, points: (t.points ?? []).map((p, i) => ({ id: `${i}`, text: p })) }))
  const s = store({ title: options.title ?? '', subtitle: options.subtitle ?? '', items: view(), duration: `${options.interval ?? 6000}ms`, paused: false, auto: true, visible: false })
  const next = () => {
    const i = items.findIndex((t) => t.id === active)
    active = items[(i + 1) % items.length]?.id ?? ''
    s.set({ items: view() })
    schedule(opts.interval ?? 6000)
  }
  const schedule = (ms: number) => {
    clearTimeout(timer)
    if (!s.getState().auto || items.length < 2 || reduce()) return
    remaining = ms
    startedAt = performance.now()
    if (!paused) timer = setTimeout(next, ms)
  }
  const pause = () => {
    if (paused) return
    paused = true
    clearTimeout(timer)
    remaining -= performance.now() - startedAt
    s.set({ paused: true })
  }
  const resume = () => {
    if (!paused || root?.matches(':hover') || root?.contains(document.activeElement)) return
    paused = false
    startedAt = performance.now()
    if (s.getState().auto && !reduce()) timer = setTimeout(next, Math.max(remaining, 0))
    s.set({ paused: false })
  }
  const onKey = (e: KeyboardEvent) => {
    const tab = (e.target as HTMLElement).closest?.('[role="tab"]')
    if (!tab) return
    const i = items.findIndex((t) => t.id === active)
    const to = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : null
    if (to === null) return
    e.preventDefault()
    const t = items[(to + items.length) % items.length]
    api.select(t.id)
    root?.querySelector<HTMLElement>(`[role="tab"][data-id="${t.id}"]`)?.focus()
  }
  const out = () => setTimeout(resume, 0)
  const api = {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('pointerenter', pause)
      el?.addEventListener('pointerleave', out)
      el?.addEventListener('focusin', pause)
      el?.addEventListener('focusout', out)
      el?.addEventListener('keydown', onKey)
      stop = onVisible(el, () => {
        s.set({ visible: true })
        schedule(opts.interval ?? 6000)
      })
    },
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setItems(v: FeatureTab[]) {
      items = v ?? []
      if (!items.some((t) => t.id === active)) active = items[0]?.id ?? ''
      s.set({ items: view() })
    },
    setInterval(v: number | undefined) {
      opts = { ...opts, interval: v }
      s.set({ duration: `${v ?? 6000}ms` })
    },
    /** Choosing a tab yourself stops the rotation. */
    select(id: string) {
      active = id
      clearTimeout(timer)
      s.set({ items: view(), auto: false })
    },
    destroy() {
      stop()
      clearTimeout(timer)
      root?.removeEventListener('pointerenter', pause)
      root?.removeEventListener('pointerleave', out)
      root?.removeEventListener('focusin', pause)
      root?.removeEventListener('focusout', out)
      root?.removeEventListener('keydown', onKey)
    },
  }
  return api
}
