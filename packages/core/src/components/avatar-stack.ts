// Avatar stack: overlapping avatars that fan out on hover (CSS), with a "+N" for the rest.
import { store } from '../store'

export interface Avatar { id: string; name: string; color?: string; src?: string }
export interface AvatarStackState<T extends Avatar = Avatar> { shown: (T & { initials: string })[]; more: number; moreLabel: string }

export function createAvatarStack<T extends Avatar>(options: { items: T[]; max?: number }) {
  let items = options.items ?? []
  let max = options.max ?? 5
  const make = (): AvatarStackState<T> => {
    const shown = items.slice(0, max).map((a) => ({ ...a, initials: a.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase() }))
    const more = Math.max(0, items.length - max)
    return { shown, more, moreLabel: `+${more}` }
  }
  const s = store<AvatarStackState<T>>(make())
  return {
    ...s,
    mount(_root?: HTMLElement) {},
    setItems(next: T[]) {
      if (next === items) return
      items = next ?? []
      s.set(make())
    },
    setMax(next: number | undefined) {
      max = next ?? 5
      s.set(make())
    },
    destroy() {},
  }
}
