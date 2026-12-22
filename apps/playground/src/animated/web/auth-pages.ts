// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineLoginCard } from '@registry/web/login-card'
import { defineSignupSteps } from '@registry/web/signup-steps'
import { defineNotFound } from '@registry/web/not-found'
import { defineCookieConsent } from '@registry/web/cookie-consent'
import { cookies, lost, plans, providers, roles, themeStyle } from '../template-content/auth-pages'

// Sign-in, sign-up and 404: Tally’s account pages: a sign-in card, sign-up in three steps, a 404 that leans toward the pointer and a cookie notice, all in the brand’s green.
const section = (el: HTMLElement, scene?: HTMLElement, name?: string) => {
  const wrap = document.createElement('div')
  wrap.dataset.slot = 'template-section'
  if (scene && name) {
    wrap.dataset.backdrop = name
    wrap.append(scene)
  }
  wrap.append(el)
  return wrap
}

export function mount(root: HTMLElement) {
  const main = document.createElement('main')
  main.dataset.template = 'auth-pages'
  main.dataset.usScheme = 'light'
  main.setAttribute('style', themeStyle)
  defineLoginCard()
  defineSignupSteps()
  defineNotFound()
  defineCookieConsent()
  const b0 = document.createElement('us-login-card')
  Object.assign(b0, { heading: 'Welcome back to Tally' })
  Object.assign(b0, { subtitle: 'Your clients are waiting to pay you.' })
  Object.assign(b0, { providers: providers })
  const b1 = document.createElement('us-signup-steps')
  Object.assign(b1, { title: 'Start your free month' })
  Object.assign(b1, { roles: roles })
  Object.assign(b1, { plans: plans })
  const b2 = document.createElement('us-not-found')
  Object.assign(b2, { title: 'This invoice wandered off' })
  Object.assign(b2, { subtitle: 'The link may be old, or it was deleted. These usually help.' })
  Object.assign(b2, { links: lost })
  const b3 = document.createElement('us-cookie-consent')
  Object.assign(b3, { title: 'Two kinds of cookie' })
  Object.assign(b3, { text: 'One keeps you signed in. The other tells us which screens confuse people. You choose.' })
  Object.assign(b3, { kinds: cookies })
  main.append(section(b0), section(b1), section(b2), section(b3))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
