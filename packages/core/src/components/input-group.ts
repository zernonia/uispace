// Input group: a text field with addons inside its border (an icon, "https://", a unit, a
// button). The value is the input's own; the controller reports it as you type.
import { store } from '../store'

export function createInputGroup(options: { value?: string; placeholder?: string; type?: string; onValueChange?: (e: { value: string }) => void }) {
  let opts = options
  let field: HTMLInputElement | null = null
  const s = store({ placeholder: options.placeholder ?? '', type: options.type ?? 'text' })
  const onInput = () => opts.onValueChange?.({ value: field!.value })
  return {
    ...s,
    mount(root?: HTMLElement) {
      field = root?.querySelector('input') ?? null
      if (field && options.value !== undefined) field.value = options.value
      field?.addEventListener('input', onInput)
      // Addons nobody filled take no room.
      root?.querySelectorAll<HTMLElement>('[data-slot="input-group-addon"]').forEach((a) => a.toggleAttribute('data-us-empty', !a.textContent?.trim() && !a.querySelector('*')))
    },
    setOptions(next: { onValueChange?: (e: { value: string }) => void }) {
      opts = { ...opts, ...next }
    },
    setValue(next: string | undefined) {
      if (field && next !== undefined && field.value !== next) field.value = next
      opts = { ...opts, value: next }
    },
    setPlaceholder(next: string | undefined) {
      s.set({ placeholder: next ?? '' })
    },
    setType(next: string | undefined) {
      s.set({ type: next ?? 'text' })
    },
    destroy() {
      field?.removeEventListener('input', onInput)
    },
  }
}
