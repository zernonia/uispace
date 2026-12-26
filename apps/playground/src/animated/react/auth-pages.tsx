/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { AuthSplit } from '@registry/react/auth-split'
import { NotFound } from '@registry/react/not-found'
import { CookieConsent } from '@registry/react/cookie-consent'
import { app, cookies, face, lost, providers, theme } from '../template-content/auth-pages'

// Sign-in, sign-up and 404: Tally’s account pages: sign in, create an account or get a new password in one form that changes in place, beside the product and a customer’s words, then a 404 that leans toward the pointer and a cookie notice.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="auth-pages" data-us="" data-us-scheme="light" style={theme as CSSProperties}>
        <div data-slot="template-section"><AuthSplit brand={'Tally'} app={app} signinTitle={'Welcome back'} signupTitle={'Start your free month'} signupText={'No card needed. Your first invoice takes two minutes.'} providers={providers} quote={'I used to spend Friday afternoons chasing invoices. Now I spend them at the pottery wheel.'} author={'Nadia Okafor'} byline={'Founder, Juno Ceramics'} avatar={face} /></div>
        <div data-slot="template-section"><NotFound title={'This invoice wandered off'} subtitle={'The link may be old, or it was deleted. These usually help.'} links={lost} /></div>
        <div data-slot="template-section"><CookieConsent title={'Two kinds of cookie'} text={'One keeps you signed in. The other tells us which screens confuse people. You choose.'} kinds={cookies} /></div>
      </main>
    </div>
  )
}
