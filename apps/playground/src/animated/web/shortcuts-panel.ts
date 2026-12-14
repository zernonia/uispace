// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineShortcutsPanel, type ShortcutsPanelElement } from '@registry/web/shortcuts-panel'
import { log } from '../../components/web/log'
import { shortcuts } from '../items'

export function mount(root: HTMLElement) {
  defineShortcutsPanel()

  const el = document.createElement('us-shortcuts-panel') as ShortcutsPanelElement
  const apply = () => {
    el.heading = 'Keyboard shortcuts'
    el.subheading = 'Everything without the mouse.'
    el.groups = shortcuts
  }
  apply()

  el.addEventListener('platformchange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Platform: ${e.platform}`)
  })
  root.append(el)
}
