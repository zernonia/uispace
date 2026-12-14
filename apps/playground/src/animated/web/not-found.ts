// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineNotFound, type NotFoundElement } from '@registry/web/not-found'
import { log } from '../../components/web/log'
import { lostLinks } from '../items'

export function mount(root: HTMLElement) {
  defineNotFound()

  const el = document.createElement('us-not-found') as NotFoundElement
  const apply = () => {
    el.title = 'This page drifted off'
    el.subtitle = 'The link may be old, or the page moved. Try a search, or start from one of these.'
    el.links = lostLinks
  }
  apply()

  el.addEventListener('find', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Searched ${e.query}`)
  })
  el.addEventListener('navigate', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Went to ${e.id}`)
  })
  root.append(el)
}
