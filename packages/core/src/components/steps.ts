// Steps: a row of numbered steps; the line between them fills toward the current one and
// finished steps pop a check.
import { store } from '../store'

export interface Step { id: string; label: string }
export interface StepsState<T extends Step = Step> { steps: (T & { index: number; number: string; status: 'done' | 'current' | 'todo' })[]; current: number }

export function createSteps<T extends Step>(options: { items: T[]; current?: number }) {
  let items = options.items ?? []
  let current = options.current ?? 0
  const make = (): StepsState<T> => ({
    current,
    steps: items.map((s, index) => ({ ...s, index, number: String(index + 1), status: index < current ? 'done' : index === current ? 'current' : 'todo' })),
  })
  const s = store<StepsState<T>>(make())
  let root: HTMLElement | undefined
  const paint = () => root?.style.setProperty('--steps-progress', String(items.length > 1 ? current / (items.length - 1) : 0))
  return {
    ...s,
    mount(el: HTMLElement) {
      root = el
      paint()
    },
    setItems(next: T[]) {
      if (next === items) return
      items = next ?? []
      s.set(make())
      paint()
    },
    setCurrent(next: number | undefined) {
      if ((next ?? 0) === current) return
      current = Math.max(0, Math.min(items.length - 1, next ?? 0))
      s.set(make())
      paint()
    },
    destroy() {},
  }
}
