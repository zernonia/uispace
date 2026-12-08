// Native select: the platform's own <select>, styled to match, for forms and mobile. The
// value lives on the element; the controller keeps it in step with the `value` prop.
import { store } from '../store'

export interface SelectOption { value: string; label: string; disabled?: boolean }

export function createNativeSelect(options: { options: SelectOption[]; value?: string; placeholder?: string; onChange?: (e: { value: string }) => void }) {
  let opts = options
  let field: HTMLSelectElement | null = null
  let frame = 0
  const s = store({ options: options.options ?? [], value: options.value ?? '', placeholder: options.placeholder })
  // Options render after state changes, so apply the value once the framework has drawn them.
  const apply = () => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      if (field && field.value !== s.getState().value) field.value = s.getState().value
    })
  }
  const onChange = () => {
    if (!field) return
    s.set({ value: field.value })
    opts.onChange?.({ value: field.value })
  }
  return {
    ...s,
    mount(root?: HTMLElement) {
      field = root?.querySelector('select') ?? null
      field?.addEventListener('change', onChange)
      if (field) field.value = s.getState().value
      apply()
    },
    setOptions(next: { onChange?: (e: { value: string }) => void }) {
      opts = { ...opts, ...next }
    },
    setItems(next: SelectOption[]) {
      s.set({ options: next ?? [] })
      apply()
    },
    setValue(next: string | undefined) {
      if ((next ?? '') === s.getState().value) return
      s.set({ value: next ?? '' })
      apply()
    },
    setPlaceholder(next: string | undefined) {
      s.set({ placeholder: next })
    },
    destroy() {
      cancelAnimationFrame(frame)
      field?.removeEventListener('change', onChange)
    },
  }
}
