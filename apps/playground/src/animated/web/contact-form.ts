// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineContactForm, type ContactFormElement } from '@registry/web/contact-form'
import { log } from '../../components/web/log'
import { contactDetails } from '../items'

export function mount(root: HTMLElement) {
  defineContactForm()

  const el = document.createElement('us-contact-form') as ContactFormElement
  const apply = () => {
    el.title = 'Talk to us'
    el.subtitle = 'Questions about Pro, licences or a custom component? We’re happy to help.'
    el.details = contactDetails
  }
  apply()

  el.addEventListener('send', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Sent by ${e.name}`)
  })
  root.append(el)
}
