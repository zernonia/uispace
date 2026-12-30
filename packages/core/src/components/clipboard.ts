// Clipboard: a value (a command, a key, a link) with a copy button. The icon morphs into a
// check when it's copied, and back after a moment.
import { copyText } from '../copy'
import { store } from '../store'

export function createClipboard(options: { value: string; timeout?: number; onCopy?: (e: { value: string }) => void }) {
  let opts = options
  let timer = 0
  const s = store({ value: options.value ?? '', copied: false, label: 'Copy to clipboard' })
  return {
    ...s,
    mount(_root?: HTMLElement) {},
    setOptions(next: { onCopy?: (e: { value: string }) => void }) {
      opts = { ...opts, ...next }
    },
    setValue(next: string) {
      s.set({ value: next ?? '' })
    },
    async copy() {
      const value = s.getState().value
      const ok = await copyText(value)
      clearTimeout(timer)
      s.set({ copied: ok, label: ok ? 'Copied' : 'Copy failed: select and copy instead' })
      if (ok) opts.onCopy?.({ value })
      timer = window.setTimeout(() => s.set({ copied: false, label: 'Copy to clipboard' }), opts.timeout ?? 1600)
    },
    destroy() {
      clearTimeout(timer)
    },
  }
}
