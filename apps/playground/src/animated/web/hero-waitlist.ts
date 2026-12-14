// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHeroWaitlist, type HeroWaitlistElement } from '@registry/web/hero-waitlist'
import { log } from '../../components/web/log'
import { waitlistFaces } from '../items'

export function mount(root: HTMLElement) {
  defineHeroWaitlist()

  const el = document.createElement('us-hero-waitlist') as HeroWaitlistElement
  const apply = () => {
    el.heading = 'Motion that ships to every framework'
    el.subheading = 'uispace adds new blocks and templates every month. Join the list for early access and launch pricing.'
    el.badge = 'Templates are coming in January'
    el.count = 2418
    el.avatars = waitlistFaces
  }
  apply()

  el.addEventListener('join', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Joined as #${e.position}`)
  })
  root.append(el)
}
