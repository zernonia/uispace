// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDevExplorer, type DevExplorerElement } from '@registry/web/dev-explorer'
import { log } from '../../components/web/log'
import { fileNodes, fileContents } from '../items'

export function mount(root: HTMLElement) {
  defineDevExplorer()

  const el = document.createElement('us-dev-explorer') as DevExplorerElement
  const apply = () => {
    el.heading = 'Browse the source'
    el.subheading = 'Pick a file to read it.'
    el.files = fileNodes
    el.contents = fileContents
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Opened ${e.path}`)
  })
  root.append(el)
}
