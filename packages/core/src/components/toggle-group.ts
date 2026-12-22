// Toggle group: a row of options where one (or several) can be on; a pill slides to the
// chosen one. Arrow keys move between options (roving focus), Space or Enter toggles.
import { animate } from 'animejs'
import { store } from '../store'
import { timing } from '../motion'

export interface ToggleOption { value: string; label: string; disabled?: boolean }
export interface ToggleItem extends ToggleOption { on: boolean; tabindex: number }

const SPRING = { type: 'spring', stiffness: 420, damping: 34 } as const

export function createToggleGroup(options: { items: ToggleOption[]; value?: string[]; multiple?: boolean; onValueChange?: (e: { value: string[] }) => void }) {
  let opts = options
  let items = options.items ?? []
  let value = options.value ?? (options.multiple ? [] : items[0] ? [items[0].value] : [])
  let focus = value[0] ?? items[0]?.value
  let root: HTMLElement | undefined
  let placed = false
  const build = () => items.map((i) => ({ ...i, on: value.includes(i.value), tabindex: i.value === focus ? 0 : -1 }))
  const s = store({ items: build() as ToggleItem[], multiple: !!options.multiple })
  const pill = () => {
    if (!root || opts.multiple) return
    const on = root.querySelector<HTMLElement>('[data-slot="toggle-group-item"][aria-pressed="true"]')
    const p = root.querySelector<HTMLElement>('[data-slot="toggle-group-pill"]')
    if (!p) return
    if (!on) {
      p.style.opacity = '0'
      return
    }
    const r = root.getBoundingClientRect()
    const b = on.getBoundingClientRect()
    const to = { translateX: b.left - r.left + root.scrollLeft, width: b.width, opacity: 1 }
    if (!placed || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      Object.assign(p.style, { transform: `translateX(${to.translateX}px)`, width: `${to.width}px`, opacity: '1' })
      placed = true
    } else animate(p, { ...to, ...timing(SPRING, p) })
  }
  const update = () => {
    s.set({ items: build() })
    requestAnimationFrame(pill)
  }
  const onKey = (e: KeyboardEvent) => {
    const list = items.filter((i) => !i.disabled)
    const at = list.findIndex((i) => i.value === focus)
    let next = at
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (at + 1) % list.length
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (at - 1 + list.length) % list.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = list.length - 1
    else return
    e.preventDefault()
    focus = list[next].value
    update()
    requestAnimationFrame(() => root?.querySelector<HTMLElement>(`[data-slot="toggle-group-item"][data-value="${CSS.escape(focus!)}"]`)?.focus())
  }
  const sizes = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => pill()) : undefined
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('keydown', onKey)
      if (el) sizes?.observe(el)
      requestAnimationFrame(pill)
    },
    setOptions(next: { onValueChange?: (e: { value: string[] }) => void }) {
      opts = { ...opts, ...next }
    },
    setItems(next: ToggleOption[]) {
      items = next ?? []
      update()
    },
    setValue(next: string[] | undefined) {
      if (!next) return
      value = next
      update()
    },
    setMultiple(next: boolean | undefined) {
      opts = { ...opts, multiple: !!next }
      s.set({ multiple: !!next })
    },
    toggle(v: string) {
      const item = items.find((i) => i.value === v)
      if (!item || item.disabled) return
      focus = v
      value = opts.multiple ? (value.includes(v) ? value.filter((x) => x !== v) : [...value, v]) : [v]
      update()
      opts.onValueChange?.({ value })
    },
    destroy() {
      root?.removeEventListener('keydown', onKey)
      sizes?.disconnect()
    },
  }
}
