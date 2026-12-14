// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineJsonViewer, type JsonViewerElement } from '@registry/web/json-viewer'
import { jsonSample } from '../items'

export function mount(root: HTMLElement) {
  defineJsonViewer()

  const el = document.createElement('us-json-viewer') as JsonViewerElement
  const apply = () => {
    el.data = jsonSample
    el.expand = 0
    el.label = 'response'
  }
  apply()


  root.append(el)
}
