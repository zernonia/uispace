// Editable: text that turns into a field when you click it (or press Enter); Enter or
// leaving saves, Escape cancels. Empty values fall back to a placeholder.
import { store } from '../store'

export function createEditable(options: { value: string; placeholder?: string; onValueChange?: (e: { value: string }) => void }) {
  let opts = options
  let root: HTMLElement | undefined
  const s = store({ value: options.value ?? '', editing: false, placeholder: options.placeholder ?? 'Click to edit' })
  const input = () => root?.querySelector<HTMLInputElement>('[data-slot="editable-input"]') ?? null
  const commit = (save: boolean) => {
    const field = input()
    if (!s.getState().editing) return
    const next = field?.value.trim() ?? s.getState().value
    s.set({ editing: false, value: save ? next : s.getState().value })
    if (save && next !== opts.value) {
      opts = { ...opts, value: next }
      opts.onValueChange?.({ value: next })
    }
    requestAnimationFrame(() => root?.querySelector<HTMLElement>('[data-slot="editable-preview"]')?.focus())
  }
  const onKey = (e: KeyboardEvent) => {
    if (!(e.target as Element).matches?.('[data-slot="editable-input"]')) return
    if (e.key === 'Enter') commit(true)
    else if (e.key === 'Escape') commit(false)
    else return
    e.preventDefault()
  }
  const onBlur = (e: FocusEvent) => {
    if (!(e.target as Element).matches?.('[data-slot="editable-input"]')) return
    // Moving to a Submit or Cancel button of the same editable lets that button decide.
    const next = e.relatedTarget as Element | null
    if (next && root?.contains(next) && next.matches('[data-slot="editable-submit"], [data-slot="editable-cancel"]')) return
    queueMicrotask(() => commit(true))
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('keydown', onKey)
      el?.addEventListener('focusout', onBlur)
    },
    setOptions(next: { onValueChange?: (e: { value: string }) => void }) {
      opts = { ...opts, ...next }
    },
    setValue(next: string) {
      opts = { ...opts, value: next ?? '' }
      if (!s.getState().editing) s.set({ value: next ?? '' })
    },
    setPlaceholder(next: string | undefined) {
      s.set({ placeholder: next ?? 'Click to edit' })
    },
    /** Saves what is in the field. */
    submit: () => commit(true),
    /** Puts the text back as it was. */
    cancel: () => commit(false),
    edit() {
      s.set({ editing: true })
      requestAnimationFrame(() => {
        const field = input()
        if (!field) return
        field.value = s.getState().value
        field.focus()
        field.select()
      })
    },
    destroy() {
      root?.removeEventListener('keydown', onKey)
      root?.removeEventListener('focusout', onBlur)
    },
  }
}
