// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { AuthSplit } from '@registry/angular/auth-split'
import { NotFound } from '@registry/angular/not-found'
import { CookieConsent } from '@registry/angular/cookie-consent'
import { app, cookies, face, lost, providers, themeStyle } from '../template-content/auth-pages'

// Sign-in, sign-up and 404: Tally’s account pages: sign in, create an account or get a new password in one form that changes in place, beside the product and a customer’s words, then a 404 that leans toward the pointer and a cookie notice.
@Component({
  selector: 'demo-auth-pages',
  imports: [AuthSplit, NotFound, CookieConsent],
  template: `
    <div data-slot="template-page">
      <main data-template="auth-pages" data-us="" data-us-scheme="light" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-auth-split [brand]="'Tally'" [app]="app" [signinTitle]="'Welcome back'" [signupTitle]="'Start your free month'" [signupText]="'No card needed. Your first invoice takes two minutes.'" [providers]="providers" [quote]="'I used to spend Friday afternoons chasing invoices. Now I spend them at the pottery wheel.'" [author]="'Nadia Okafor'" [byline]="'Founder, Juno Ceramics'" [avatar]="face"></us-auth-split></div>
        <div data-slot="template-section"><us-not-found [title]="'This invoice wandered off'" [subtitle]="'The link may be old, or it was deleted. These usually help.'" [links]="lost"></us-not-found></div>
        <div data-slot="template-section"><us-cookie-consent [title]="'Two kinds of cookie'" [text]="'One keeps you signed in. The other tells us which screens confuse people. You choose.'" [kinds]="cookies"></us-cookie-consent></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly app = app
  protected readonly cookies = cookies
  protected readonly face = face
  protected readonly lost = lost
  protected readonly providers = providers
  protected readonly themeStyle = themeStyle
}
