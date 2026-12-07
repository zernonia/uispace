// Theme toggle: a sun that turns into a moon (its rays tuck in and a bite slides across).
// Controlled with `dark`; also flips on click and reports the new value.
import { store } from '../store'

export interface ThemeToggleState { dark: boolean; label: string }

export function createThemeToggle(options: { dark?: boolean; onChange?: (e: { dark: boolean }) => void }) {
  let opts = options
  const label = (dark: boolean) => (dark ? 'Switch to light theme' : 'Switch to dark theme')
  const s = store<ThemeToggleState>({ dark: !!options.dark, label: label(!!options.dark) })
  return {
    ...s,
    mount(_root?: HTMLElement) {},
    setDark(dark: boolean | undefined) {
      if (dark === undefined || dark === s.getState().dark) return
      s.set({ dark, label: label(dark) })
    },
    setOptions(next: { onChange?: (e: { dark: boolean }) => void }) {
      opts = { ...opts, ...next }
    },
    toggle() {
      const dark = !s.getState().dark
      s.set({ dark, label: label(dark) })
      opts.onChange?.({ dark })
    },
    destroy() {},
  }
}
