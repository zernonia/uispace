// Expanding search: an icon button that springs open into a search field; Escape or
// leaving it empty closes it again. Enter reports the query.
import { store } from '../store'

export interface ExpandingSearchState { open: boolean; query: string }

export function createExpandingSearch(options: { onSearch?: (e: { query: string }) => void } = {}) {
  let opts = options
  const s = store<ExpandingSearchState>({ open: false, query: '' })
  let root: HTMLElement | undefined
  const input = () => root?.querySelector<HTMLInputElement>('[data-slot="expanding-search-input"]')
  const onKey = (e: KeyboardEvent) => {
    // Escape closes it and puts focus back on the button, so keyboard users don't lose their place.
    if (e.key === 'Escape' && s.getState().open) {
      api.close()
      root?.querySelector<HTMLElement>('[data-slot="expanding-search-button"]')?.focus()
    }
    if (e.key === 'Enter' && s.getState().query.trim()) opts.onSearch?.({ query: s.getState().query.trim() })
  }
  const onInput = (e: Event) => s.set({ query: (e.target as HTMLInputElement).value })
  const onFocusOut = (e: FocusEvent) => {
    if (!root?.contains(e.relatedTarget as Node) && !s.getState().query) api.close()
  }
  const api = {
    ...s,
    mount(el: HTMLElement) {
      root = el
      el.addEventListener('keydown', onKey)
      el.addEventListener('input', onInput)
      el.addEventListener('focusout', onFocusOut)
    },
    open() {
      s.set({ open: true })
      // Focus once the field is visible.
      requestAnimationFrame(() => input()?.focus())
    },
    close() {
      s.set({ open: false, query: '' })
      const i = input()
      if (i) i.value = ''
    },
    toggle() {
      if (s.getState().open) api.close()
      else api.open()
    },
    setOptions(next: { onSearch?: (e: { query: string }) => void }) {
      opts = { ...opts, ...next }
    },
    destroy() {
      root?.removeEventListener('keydown', onKey)
      root?.removeEventListener('input', onInput)
      root?.removeEventListener('focusout', onFocusOut)
    },
  }
  return api
}
