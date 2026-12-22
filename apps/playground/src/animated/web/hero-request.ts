// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHeroRequest, type HeroRequestElement } from '@registry/web/hero-request'
import { log } from '../../components/web/log'
import { requestSamples, requestCases } from '../items'

export function mount(root: HTMLElement) {
  defineHeroRequest()

  const el = document.createElement('us-hero-request') as HeroRequestElement
  const apply = () => {
    el.heading = 'Send it once. It arrives.'
    el.subheading = 'One endpoint for WhatsApp, SMS, email and push. If one channel can’t reach someone, the next one does.'
    el.primary = 'Get API keys'
    el.secondary = 'Read the docs'
    el.note = '1,000 messages free every month. No card.'
    el.samples = requestSamples
    el.cases = requestCases
    el.sender = 'Corner Bakery'
    el.message = 'Your order is ready. Show 4829 at the counter.'
  }
  apply()

  el.addEventListener('action', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Clicked ${e.action}`)
  })
  el.addEventListener('send', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Sent to ${e.id}`)
  })
  root.append(el)
}
