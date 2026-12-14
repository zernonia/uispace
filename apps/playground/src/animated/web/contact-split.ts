// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineContactSplit, type ContactSplitElement } from '@registry/web/contact-split'
import { log } from '../../components/web/log'
import { contactWays } from '../items'

export function mount(root: HTMLElement) {
  defineContactSplit()

  const el = document.createElement('us-contact-split') as ContactSplitElement
  const apply = () => {
    el.heading = 'Talk to a human'
    el.subheading = 'Questions about licences, a bug in a block, or a talk invitation: we read everything.'
    el.ways = contactWays
    el.city = 'Kuala Lumpur'
  }
  apply()

  el.addEventListener('send', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Sent (${e.topic}) from ${e.email}`)
  })
  root.append(el)
}
