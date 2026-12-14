// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineShortcutList, type ShortcutListElement } from '@registry/web/shortcut-list'
import { shortcuts } from '../items'

export function mount(root: HTMLElement) {
  defineShortcutList()

  const el = document.createElement('us-shortcut-list') as ShortcutListElement
  const apply = () => {
    el.groups = shortcuts.slice(1, 2)
    el.placeholder = 'Find an editing shortcut…'
  }
  apply()


  root.append(el)
}
