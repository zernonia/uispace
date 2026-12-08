// Kbd: a keyboard shortcut as keycaps. Keys press down briefly when the shortcut is typed.
import { store } from '../store'

export interface KbdKey { id: string; label: string }

const NAMES: Record<string, string> = { mod: typeof navigator !== 'undefined' && navigator.platform.includes('Mac') ? '⌘' : 'Ctrl', cmd: '⌘', ctrl: 'Ctrl', shift: '⇧', alt: '⌥', option: '⌥', enter: '↵', esc: 'Esc', up: '↑', down: '↓', left: '←', right: '→', tab: '⇥', backspace: '⌫' }

function parse(keys: string[] | string) {
  const list = typeof keys === 'string' ? keys.split('+') : keys
  return list.map((k, i) => ({ id: `${i}-${k}`, label: NAMES[k.trim().toLowerCase()] ?? (k.length === 1 ? k.toUpperCase() : k) }))
}

export function createKbd(options: { keys: string[] | string }) {
  let raw = options.keys ?? []
  const s = store({ keys: parse(raw) as KbdKey[], pressed: false })
  let timer = 0
  const onKey = (e: KeyboardEvent) => {
    const want = (typeof raw === 'string' ? raw.split('+') : raw).map((k) => k.trim().toLowerCase())
    const mods = { mod: e.metaKey || e.ctrlKey, cmd: e.metaKey, ctrl: e.ctrlKey, shift: e.shiftKey, alt: e.altKey, option: e.altKey } as Record<string, boolean>
    const ok = want.every((k) => (k in mods ? mods[k] : e.key.toLowerCase() === k || (k === 'esc' && e.key === 'Escape') || (k === 'enter' && e.key === 'Enter')))
    if (!ok) return
    s.set({ pressed: true })
    clearTimeout(timer)
    timer = window.setTimeout(() => s.set({ pressed: false }), 180)
  }
  return {
    ...s,
    mount(_root?: HTMLElement) {
      window.addEventListener('keydown', onKey)
    },
    setKeys(next: string[] | string) {
      raw = next ?? []
      s.set({ keys: parse(raw) })
    },
    destroy() {
      clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    },
  }
}
