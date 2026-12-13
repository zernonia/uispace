// The controller behind presentational components (badge, card, alert…): it holds the props
// as state, so every framework renders them the same way, and gives each prop a setter.
// `parts` lists data-slot parts that should collapse when nothing fills them; they get
// `data-us-empty` (kept current as content changes), and the theme hides them.
import { store } from '../store'

type Setters<O> = { [K in keyof O & string as `set${Capitalize<K>}`]-?: (value: O[K]) => void }

export interface ViewController<O> {
  getState(): O
  subscribe(listener: () => void): () => void
  mount(root?: HTMLElement): void
  destroy(): void
}

export function createView<O extends object>(options: O, parts: string[] = []): ViewController<O> & Setters<O> {
  const s = store<O>({ ...options })
  let watch: MutationObserver | undefined
  const api: Record<string, unknown> = {
    getState: s.getState,
    subscribe: s.subscribe,
    mount(root?: HTMLElement) {
      if (!root || !parts.length) return
      const mark = () => {
        for (const part of root.querySelectorAll<HTMLElement>(parts.map((p) => `[data-slot="${p}"]`).join(','))) {
          const empty = !part.textContent?.trim() && !part.querySelector('img, svg, canvas, video, input, button, a, [data-slot]')
          if (empty !== part.hasAttribute('data-us-empty')) part.toggleAttribute('data-us-empty', empty)
        }
      }
      mark()
      watch = new MutationObserver(mark)
      watch.observe(root, { childList: true, subtree: true, characterData: true })
    },
    destroy() {
      watch?.disconnect()
    },
  }
  for (const key of Object.keys(options)) {
    api[`set${key[0].toUpperCase()}${key.slice(1)}`] = (value: unknown) => {
      if ((s.getState() as Record<string, unknown>)[key] !== value) s.set({ [key]: value } as Partial<O>)
    }
  }
  return api as unknown as ViewController<O> & Setters<O>
}
