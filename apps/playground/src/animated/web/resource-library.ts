// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineResourceLibrary, type ResourceLibraryElement } from '@registry/web/resource-library'
import { log } from '../../components/web/log'
import { resources } from '../items'

export function mount(root: HTMLElement) {
  defineResourceLibrary()

  const el = document.createElement('us-resource-library') as ResourceLibraryElement
  const apply = () => {
    el.heading = 'Learn motion, one piece at a time'
    el.subheading = 'Guides, recorded workshops and starter templates from the team.'
    el.resources = resources
  }
  apply()

  el.addEventListener('open', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Opened ${e.id}`)
  })
  root.append(el)
}
