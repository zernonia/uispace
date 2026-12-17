// Pill tabs: a raised pill springs to the chosen tab, and a faint one follows the pointer
// between tabs. Frameworks render [data-slot=pill-tabs-tab][data-id] buttons; the
// controller measures them and sets --pill-x/--pill-w (and --hover-*) on the root.

export interface PillTab {
  id: string
  label: string
}

export interface PillTabsState<T extends PillTab = PillTab> {
  items: T[]
  value: string
}

export interface PillTabsOptions<T extends PillTab = PillTab> {
  items: T[]
  value?: string
  onChange?: (event: { item: T }) => void
}

export interface PillTabs<T extends PillTab = PillTab> {
  getState(): PillTabsState<T>
  subscribe(listener: () => void): () => void
  mount(root: HTMLElement): void
  setItems(items: T[]): void
  setValue(value: string | undefined): void
  setOptions(options: Pick<PillTabsOptions<T>, 'onChange'>): void
  select(id: string): void
  destroy(): void
}

export function createPillTabs<T extends PillTab>(options: PillTabsOptions<T>): PillTabs<T> {
  let opts = options
  let state: PillTabsState<T> = { items: options.items, value: options.value ?? options.items[0]?.id ?? '' }
  let root: HTMLElement | undefined
  let sizes: ResizeObserver | undefined
  const listeners = new Set<() => void>()
  const tab = (id: string) => root?.querySelector<HTMLElement>(`[data-part="pill-tabs-tab"][data-id="${CSS.escape(id)}"]`)
  const place = (prefix: 'pill' | 'hover', el: HTMLElement | null | undefined) => {
    if (!root || !el) return
    root.style.setProperty(`--${prefix}-x`, `${el.offsetLeft}px`)
    root.style.setProperty(`--${prefix}-w`, `${el.offsetWidth}px`)
  }
  const commit = (next: Partial<PillTabsState<T>>) => {
    state = { ...state, ...next }
    listeners.forEach((l) => l())
    place('pill', tab(state.value))
  }
  const onOver = (e: PointerEvent) => {
    const el = (e.target as Element).closest<HTMLElement>('[data-part="pill-tabs-tab"]')
    if (!el) return
    // The hover pill appears under the first tab hovered, then slides between tabs.
    if (!root!.hasAttribute('data-hovering')) {
      root!.style.setProperty('--hover-transition', 'none')
      place('hover', el)
      void root!.offsetWidth
      root!.style.removeProperty('--hover-transition')
    } else place('hover', el)
    root!.setAttribute('data-hovering', '')
  }
  const onLeave = () => root?.removeAttribute('data-hovering')
  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    mount(el) {
      root = el
      el.addEventListener('pointerover', onOver)
      el.addEventListener('pointerleave', onLeave)
      // First placement without a slide.
      el.style.setProperty('--pill-transition', 'none')
      place('pill', tab(state.value))
      requestAnimationFrame(() => el.style.removeProperty('--pill-transition'))
      sizes = new ResizeObserver(() => place('pill', tab(state.value)))
      sizes.observe(el)
    },
    setItems(items) {
      if (items === state.items) return
      commit({ items, value: items.some((i) => i.id === state.value) ? state.value : items[0]?.id ?? '' })
    },
    setValue(value) {
      if (value === undefined || value === state.value) return
      commit({ value })
    },
    setOptions(next) {
      opts = { ...opts, ...next }
    },
    select(id) {
      const item = state.items.find((i) => i.id === id)
      if (!item || id === state.value) return
      commit({ value: id })
      opts.onChange?.({ item })
    },
    destroy() {
      sizes?.disconnect()
      root?.removeEventListener('pointerover', onOver)
      root?.removeEventListener('pointerleave', onLeave)
    },
  }
}
