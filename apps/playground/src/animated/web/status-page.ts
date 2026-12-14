// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineStatusPage, type StatusPageElement } from '@registry/web/status-page'
import { log } from '../../components/web/log'
import { statusComponents, incidents } from '../items'

export function mount(root: HTMLElement) {
  defineStatusPage()

  const el = document.createElement('us-status-page') as StatusPageElement
  const apply = () => {
    el.brand = 'uispace'
    el.components = statusComponents
    el.incidents = incidents
  }
  apply()

  el.addEventListener('subscribe', (event) => {
    const e = (event as CustomEvent).detail
    log(root, 'Subscribed')
  })
  root.append(el)
}
