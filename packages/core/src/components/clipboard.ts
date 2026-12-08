// Clipboard: a value (a command, a key, a link) with a copy button. The icon morphs into a
// check when it's copied, and back after a moment.
import { store } from '../store'

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Older browsers, or no clipboard permission: copy through a hidden selection.
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.cssText = 'position:fixed;opacity:0;pointer-events:none'
    document.body.append(area)
    area.select()
    let ok = false
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    }
    area.remove()
    return ok
  }
}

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
      const ok = await copy(value)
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
