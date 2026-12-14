// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSitePreview, type SitePreviewElement } from '@registry/web/site-preview'
import { log } from '../../components/web/log'
import { previewPages } from '../items'

export function mount(root: HTMLElement) {
  defineSitePreview()

  const el = document.createElement('us-site-preview') as SitePreviewElement
  const apply = () => {
    el.heading = 'Your site, live'
    el.subheading = 'Click a tab.'
    el.pages = previewPages
  }
  apply()

  el.addEventListener('open', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Opened ${e.id}`)
  })
  root.append(el)
}
