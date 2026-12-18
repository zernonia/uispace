// Shared-layout group on anime.js createLayout. Elements with the same data-layout-id
// morph into each other. The adapter supplies `flush`: how its framework waits for the DOM
// (Vue nextTick, Svelte tick, Solid is synchronous).
import { createLayout } from 'animejs'
import { timing, type Transition } from './motion'

export interface LayoutGroup {
  run(mutate: () => void): Promise<unknown>
  destroy(): void
}

export function createLayoutGroup(
  root: HTMLElement,
  flush: () => unknown,
  transition: Transition = { type: 'spring', stiffness: 170, damping: 22 },
): LayoutGroup {
  const layout = createLayout(root, {
    ...timing(transition, root),
    enterFrom: { opacity: 0 },
    leaveTo: { opacity: 0 },
  })
  return {
    async run(mutate) {
      layout.record()
      mutate()
      await flush()
      return layout.animate()
    },
    destroy() {
      layout.revert()
    },
  }
}
