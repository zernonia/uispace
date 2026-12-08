/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { LoginCard } from '@registry/react/login-card'
import { SignupSteps } from '@registry/react/signup-steps'
import { NotFound } from '@registry/react/not-found'
import { CookieConsent } from '@registry/react/cookie-consent'
import { cookies, lost, plans, providers, roles, theme } from '../template-content/auth-pages'

// Sign-in, sign-up and 404: Tally’s account pages: a sign-in card, sign-up in three steps, a 404 that leans toward the pointer and a cookie notice, all in the brand’s green.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="auth-pages" data-uv-scheme="light" style={theme as CSSProperties}>
        <div data-slot="template-section"><LoginCard providers={providers} heading={'Welcome back to Tally'} subtitle={'Your clients are waiting to pay you.'} /></div>
        <div data-slot="template-section"><SignupSteps title={'Start your free month'} roles={roles} plans={plans} /></div>
        <div data-slot="template-section"><NotFound title={'This invoice wandered off'} subtitle={'The link may be old, or it was deleted. These usually help.'} links={lost} /></div>
        <div data-slot="template-section"><CookieConsent title={'Two kinds of cookie'} text={'One keeps you signed in. The other tells us which screens confuse people. You choose.'} kinds={cookies} /></div>
      </main>
    </div>
  )
}
