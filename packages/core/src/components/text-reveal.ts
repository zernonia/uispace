// Text reveal: words (or letters) rise into place one after another when the text scrolls
// into view, and again whenever the text changes.

export interface TextRevealPart {
  key: string
  text: string
  index: number
  /** Only a space: where a line may break when the text comes in letter by letter. */
  space: boolean
}

export interface TextRevealState {
  parts: TextRevealPart[]
  text: string
}

export interface TextRevealOptions {
  text: string
  /** Reveal word by word (default) or letter by letter. */
  by?: 'word' | 'letter'
}

export interface TextReveal {
  getState(): TextRevealState
  subscribe(listener: () => void): () => void
  mount(root: HTMLElement): void
  setText(text: string): void
  setBy(by: 'word' | 'letter' | undefined): void
  destroy(): void
}

export function createTextReveal(options: TextRevealOptions): TextReveal {
  let text = options.text
  let by = options.by ?? 'word'
  let run = 0
  let root: HTMLElement | undefined
  let seen: IntersectionObserver | undefined
  const listeners = new Set<() => void>()
  // New keys each run, so every part is a fresh element that animates in.
  const split = (): TextRevealState => {
    run++
    // Inputs can arrive after the component is created (Angular, Web Components).
    const pieces = by === 'letter' ? [...(text ?? '')] : (text ?? '').split(/(?<=\s)/)
    return { text: text ?? '', parts: pieces.map((t, index) => ({ key: `${run}-${index}`, text: t, index, space: !t.trim() })) }
  }
  let state = split()
  const commit = () => {
    state = split()
    listeners.forEach((l) => l())
  }
  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    mount(el) {
      root = el
      // Parts wait below the line until the text is on screen.
      seen = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return
        root?.setAttribute('data-visible', '')
        seen?.disconnect()
      }, { threshold: 0.2 })
      seen.observe(el)
    },
    setText(next) {
      if (next === text) return
      text = next
      commit()
    },
    setBy(next) {
      if ((next ?? 'word') === by) return
      by = next ?? 'word'
      commit()
    },
    destroy() {
      seen?.disconnect()
    },
  }
}
