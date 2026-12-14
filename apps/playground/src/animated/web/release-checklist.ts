// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineReleaseChecklist, type ReleaseChecklistElement } from '@registry/web/release-checklist'
import { log } from '../../components/web/log'
import { releaseItems } from '../items'

export function mount(root: HTMLElement) {
  defineReleaseChecklist()

  const el = document.createElement('us-release-checklist') as ReleaseChecklistElement
  const apply = () => {
    el.heading = 'Ready to ship?'
    el.subheading = 'Every box, then the button.'
    el.version = 'v1.0.0'
    el.items = releaseItems
  }
  apply()

  el.addEventListener('release', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Released ${e.version}`)
  })
  root.append(el)
}
