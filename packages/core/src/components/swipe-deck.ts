// Swipe deck state, shared by every framework's SwipeDeck.
// Frameworks render `getState().cards` (top card first) as [data-card][data-id] inside the
// element passed to mount(), re-render on subscribe(), and call fling/undo from buttons.
// The gesture and every animation live in bindSwipeDeck.
import { bindSwipeDeck, type DeckController } from '../gestures/deck'

export type SwipeDirection = 1 | -1

export interface SwipeDeckItem {
  id: string
  title?: string
  subtitle?: string
  color?: string
  /** A photo filling the card; the title sits over it. */
  image?: string
}

export interface SwipeDeckSwipe<T extends SwipeDeckItem = SwipeDeckItem> {
  item: T
  /** 1 = thrown right (like), -1 = thrown left (nope). */
  dir: SwipeDirection
}

export interface SwipeDeckState<T extends SwipeDeckItem = SwipeDeckItem> {
  cards: T[]
  canUndo: boolean
}

export interface SwipeDeckOptions<T extends SwipeDeckItem = SwipeDeckItem> {
  items: T[]
  onSwipe?: (swipe: SwipeDeckSwipe<T>) => void
  onUndo?: (swipe: SwipeDeckSwipe<T>) => void
}

export interface SwipeDeck<T extends SwipeDeckItem = SwipeDeckItem> {
  getState(): SwipeDeckState<T>
  subscribe(listener: () => void): () => void
  /** Bind the gesture to the element that holds the cards. */
  mount(root: HTMLElement): void
  /** Replace the cards (a new `items` prop). Cards already swiped stay gone. */
  setItems(items: T[]): void
  setOptions(options: Partial<Omit<SwipeDeckOptions<T>, 'items'>>): void
  fling(dir: SwipeDirection): void
  undo(): void
  destroy(): void
}

export function createSwipeDeck<T extends SwipeDeckItem>(options: SwipeDeckOptions<T>): SwipeDeck<T> {
  let opts = options
  let items = options.items
  let history: SwipeDeckSwipe<T>[] = []
  const gone = new Set<string>()
  let state: SwipeDeckState<T> = { cards: [...options.items], canUndo: false }
  const listeners = new Set<() => void>()
  let gesture: DeckController | undefined

  // Immutable snapshots: every framework can compare by reference.
  const commit = (cards: T[]) => {
    state = { cards, canUndo: history.length > 0 }
    listeners.forEach((l) => l())
  }

  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    mount(root) {
      gesture?.destroy()
      gesture = bindSwipeDeck(root, {
        onSwipe: (id, dir) => {
          const item = state.cards.find((c) => c.id === id)
          if (!item) return
          gone.add(id)
          history = [...history, { item, dir }]
          commit(state.cards.filter((c) => c !== item))
          opts.onSwipe?.({ item, dir })
        },
      })
    },
    setItems(next) {
      if (next === items) return
      items = next
      commit(next.filter((c) => !gone.has(c.id)))
    },
    setOptions(next) {
      opts = { ...opts, ...next }
    },
    fling(dir) {
      gesture?.fling(dir)
    },
    undo() {
      const last = history.at(-1)
      if (!last) return
      history = history.slice(0, -1)
      gone.delete(last.item.id)
      commit([last.item, ...state.cards])
      opts.onUndo?.(last)
    },
    // Unbinds the gesture; subscribers stay so a remount (React StrictMode) keeps working.
    destroy() {
      gesture?.destroy()
      gesture = undefined
    },
  }
}
