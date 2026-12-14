// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBrowserTabs, type BrowserTabsElement } from '@registry/web/browser-tabs'
import { log } from '../../components/web/log'
import { browserTabs, browserTabsMany } from '../items'

export function mount(root: HTMLElement) {
  defineBrowserTabs()

  const el = document.createElement('us-browser-tabs') as BrowserTabsElement
  const apply = () => {
    el.tabs = browserTabsMany
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Switched to ${e.id}`)
  })
  root.append(el)
}
