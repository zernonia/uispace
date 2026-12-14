// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineApiExplorer, type ApiExplorerElement } from '@registry/web/api-explorer'
import { log } from '../../components/web/log'
import { endpoints } from '../items'

export function mount(root: HTMLElement) {
  defineApiExplorer()

  const el = document.createElement('us-api-explorer') as ApiExplorerElement
  const apply = () => {
    el.heading = 'Try the API'
    el.subheading = 'Real requests, fake data.'
    el.endpoints = endpoints
  }
  apply()

  el.addEventListener('send', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Sent ${e.id}`)
  })
  root.append(el)
}
