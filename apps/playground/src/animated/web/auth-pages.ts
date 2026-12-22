// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineAuthSplit } from '@registry/web/auth-split'
import { defineNotFound } from '@registry/web/not-found'
import { defineCookieConsent } from '@registry/web/cookie-consent'
import { app, cookies, face, lost, providers, themeStyle } from '../template-content/auth-pages'

// Sign-in, sign-up and 404: Tally’s account pages: sign in, create an account or get a new password in one form that changes in place, beside the product and a customer’s words, then a 404 that leans toward the pointer and a cookie notice.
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
  defineAuthSplit()
  defineNotFound()
  defineCookieConsent()
  const b0 = document.createElement('us-auth-split')
  Object.assign(b0, { brand: 'Tally' })
  Object.assign(b0, { app: app })
  Object.assign(b0, { signinTitle: 'Welcome back' })
  Object.assign(b0, { signupTitle: 'Start your free month' })
  Object.assign(b0, { signupText: 'No card needed. Your first invoice takes two minutes.' })
  Object.assign(b0, { providers: providers })
  Object.assign(b0, { quote: 'I used to spend Friday afternoons chasing invoices. Now I spend them at the pottery wheel.' })
  Object.assign(b0, { author: 'Nadia Okafor' })
  Object.assign(b0, { byline: 'Founder, Juno Ceramics' })
  Object.assign(b0, { avatar: face })
  const b1 = document.createElement('us-not-found')
  Object.assign(b1, { title: 'This invoice wandered off' })
  Object.assign(b1, { subtitle: 'The link may be old, or it was deleted. These usually help.' })
  Object.assign(b1, { links: lost })
  const b2 = document.createElement('us-cookie-consent')
  Object.assign(b2, { title: 'Two kinds of cookie' })
  Object.assign(b2, { text: 'One keeps you signed in. The other tells us which screens confuse people. You choose.' })
  Object.assign(b2, { kinds: cookies })
  main.append(section(b0), section(b1), section(b2))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
