// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDocsNavigator, type DocsNavigatorElement } from '@registry/web/docs-navigator'
import { log } from '../../components/web/log'
import { docGroups, docPages } from '../items'

export function mount(root: HTMLElement) {
  defineDocsNavigator()

  const el = document.createElement('us-docs-navigator') as DocsNavigatorElement
  const apply = () => {
    el.heading = 'Documentation'
    el.subheading = ''
    el.groups = docGroups
    el.pages = docPages
  }
  apply()

  el.addEventListener('navigate', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Page ${e.id}`)
  })
  root.append(el)
}
