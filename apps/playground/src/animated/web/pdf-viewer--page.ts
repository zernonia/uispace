// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePdfViewer, type PdfViewerElement } from '@registry/web/pdf-viewer'
import { log } from '../../components/web/log'
import { ferryGuide } from '../items'

export function mount(root: HTMLElement) {
  definePdfViewer()

  const el = document.createElement('us-pdf-viewer') as PdfViewerElement
  const apply = () => {
    el.src = ferryGuide
    el.name = 'Ferry guide'
    el.page = 4
    el.thumbnails = false
    el.height = 420
  }
  apply()

  el.addEventListener('pagechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Page ${e.page} of ${e.pages}`)
  })
  root.append(el)
}
