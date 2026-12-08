// Skeleton: a shimmering placeholder in the shape of what is loading (an optional avatar and
// a few lines); when `loading` turns false the real content fades in.
import { store } from '../store'

export interface SkeletonBar { id: string; width: string }

const WIDTHS = ['92%', '78%', '64%', '86%', '52%', '70%']

export function createSkeleton(options: { loading?: boolean; lines?: number; avatar?: boolean }) {
  const bars = (n: number) => Array.from({ length: Math.max(1, n) }, (_, i) => ({ id: String(i), width: i === n - 1 && n > 1 ? '48%' : WIDTHS[i % WIDTHS.length] }))
  const s = store({ loading: options.loading ?? true, avatar: !!options.avatar, bars: bars(options.lines ?? 3) as SkeletonBar[] })
  return {
    ...s,
    mount(_root?: HTMLElement) {},
    setLoading(next: boolean | undefined) {
      if ((next ?? true) !== s.getState().loading) s.set({ loading: next ?? true })
    },
    setLines(next: number | undefined) {
      s.set({ bars: bars(next ?? 3) })
    },
    setAvatar(next: boolean | undefined) {
      s.set({ avatar: !!next })
    },
    destroy() {},
  }
}
