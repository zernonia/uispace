// Limelight nav: a bar of icon tabs with a lamp above the active one; the lamp and its cone
// of light glide to whichever you pick.
import { animate } from 'animejs'
import { store } from '../store'
import { timing } from '../motion'

export interface LimelightItem { id: string; label: string; icon: string }
export interface LimelightTab extends LimelightItem { active: boolean }

const SPRING = { type: 'spring', stiffness: 380, damping: 30 } as const

export function createLimelightNav(options: { items: LimelightItem[]; value?: string; onValueChange?: (e: { value: string }) => void }) {
  let opts = options
  let items = options.items ?? []
  let value = options.value ?? items[0]?.id ?? ''
  let root: HTMLElement | undefined
  let placed = false
  const tabs = () => items.map((i) => ({ ...i, active: i.id === value }))
  const s = store({ tabs: tabs() as LimelightTab[] })
  const lamp = () => {
    const tab = root?.querySelector<HTMLElement>(`[data-slot="limelight-nav-tab"][data-id="${CSS.escape(value)}"]`)
    const light = root?.querySelector<HTMLElement>('[data-slot="limelight-nav-light"]')
    if (!tab || !light) return
    const x = tab.offsetLeft + tab.offsetWidth / 2 - light.offsetWidth / 2
    if (!placed || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      light.style.transform = `translateX(${x}px)`
      placed = true
    } else animate(light, { translateX: x, ...timing(SPRING, light) })
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      requestAnimationFrame(lamp)
    },
    setOptions(next: { onValueChange?: (e: { value: string }) => void }) {
      opts = { ...opts, ...next }
    },
    setItems(next: LimelightItem[]) {
      items = next ?? []
      s.set({ tabs: tabs() })
      requestAnimationFrame(lamp)
    },
    setValue(next: string | undefined) {
      if (!next || next === value) return
      value = next
      s.set({ tabs: tabs() })
      requestAnimationFrame(lamp)
    },
    select(id: string) {
      if (id === value) return
      value = id
      s.set({ tabs: tabs() })
      requestAnimationFrame(lamp)
      opts.onValueChange?.({ value })
    },
    destroy() {},
  }
}
