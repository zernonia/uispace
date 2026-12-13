import { Component } from '@angular/core'
import { LoginCard } from './components/uispace/login-card'
import { SignupSteps } from './components/uispace/signup-steps'
import { NotFound } from './components/uispace/not-found'
import { CookieConsent } from './components/uispace/cookie-consent'
import { cookies, lost, plans, providers, roles, themeStyle } from './content'

// Sign-in, sign-up and 404: Tally’s account pages: a sign-in card, sign-up in three steps, a 404 that leans toward the pointer and a cookie notice, all in the brand’s green.
@Component({
  selector: 'app-auth-pages',
  imports: [LoginCard, SignupSteps, NotFound, CookieConsent],
  template: `
    <main data-template="auth-pages" data-us-scheme="light" [attr.style]="themeStyle">
      <div data-slot="template-section"><us-login-card [providers]="providers" [heading]="'Welcome back to Tally'" [subtitle]="'Your clients are waiting to pay you.'"></us-login-card></div>
      <div data-slot="template-section"><us-signup-steps [title]="'Start your free month'" [roles]="roles" [plans]="plans"></us-signup-steps></div>
      <div data-slot="template-section"><us-not-found [title]="'This invoice wandered off'" [subtitle]="'The link may be old, or it was deleted. These usually help.'" [links]="lost"></us-not-found></div>
      <div data-slot="template-section"><us-cookie-consent [title]="'Two kinds of cookie'" [text]="'One keeps you signed in. The other tells us which screens confuse people. You choose.'" [kinds]="cookies"></us-cookie-consent></div>
    </main>
  `,
})
export class AuthPagesPage {
  protected readonly cookies = cookies
  protected readonly lost = lost
  protected readonly plans = plans
  protected readonly providers = providers
  protected readonly roles = roles
  protected readonly themeStyle = themeStyle
}
