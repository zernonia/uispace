// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAuthSplit, type AuthSplitElement } from '@registry/web/auth-split'
import { log } from '../../components/web/log'
import { ledgerApp, authFace } from '../items'

export function mount(root: HTMLElement) {
  defineAuthSplit()

  const el = document.createElement('us-auth-split') as AuthSplitElement
  const apply = () => {
    el.brand = 'Tally'
    el.signinTitle = 'Welcome back'
    el.signupTitle = 'Start your free month'
    el.signupText = 'No card needed.'
    el.providers = ['Google', 'Apple']
    el.app = ledgerApp
    el.quote = 'I used to spend Friday afternoons chasing invoices. Now I spend them at the pottery wheel.'
    el.author = 'Nadia Okafor'
    el.byline = 'Founder, Juno Ceramics'
    el.avatar = authFace
  }
  apply()

  el.addEventListener('authenticate', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.mode}: ${e.email}`)
  })
  el.addEventListener('provider', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Continue with ${e.provider}`)
  })
  root.append(el)
}
