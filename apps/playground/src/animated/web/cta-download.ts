// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCtaDownload, type CtaDownloadElement } from '@registry/web/cta-download'
import { log } from '../../components/web/log'
import { platforms } from '../items'

export function mount(root: HTMLElement) {
  defineCtaDownload()

  const el = document.createElement('us-cta-download') as CtaDownloadElement
  const apply = () => {
    el.heading = 'Take uispace offline'
    el.subheading = 'The desktop app keeps every component, block and template on your machine, with copy-paste code for all six frameworks.'
    el.app = 'uispace for desktop'
    el.version = '2.4'
    el.platforms = platforms
  }
  apply()

  el.addEventListener('download', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Downloading for ${e.platform}`)
  })
  root.append(el)
}
