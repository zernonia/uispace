import { Component } from '@angular/core'
import { LoginCard } from './components/uiverse/login-card'
import { SignupSteps } from './components/uiverse/signup-steps'
import { NotFound } from './components/uiverse/not-found'
import { CookieConsent } from './components/uiverse/cookie-consent'
import { cookies, lost, plans, providers, roles, themeStyle } from './content'

// Sign-in, sign-up and 404: Tally’s account pages: a sign-in card, sign-up in three steps, a 404 that leans toward the pointer and a cookie notice, all in the brand’s green.
@Component({
  selector: 'app-auth-pages',
  imports: [LoginCard, SignupSteps, NotFound, CookieConsent],
  template: `
    <main data-template="auth-pages" data-uv-scheme="light" [attr.style]="themeStyle">
      <div data-slot="template-section"><uv-login-card [providers]="providers" [heading]="'Welcome back to Tally'" [subtitle]="'Your clients are waiting to pay you.'"></uv-login-card></div>
      <div data-slot="template-section"><uv-signup-steps [title]="'Start your free month'" [roles]="roles" [plans]="plans"></uv-signup-steps></div>
      <div data-slot="template-section"><uv-not-found [title]="'This invoice wandered off'" [subtitle]="'The link may be old, or it was deleted. These usually help.'" [links]="lost"></uv-not-found></div>
      <div data-slot="template-section"><uv-cookie-consent [title]="'Two kinds of cookie'" [text]="'One keeps you signed in. The other tells us which screens confuse people. You choose.'" [kinds]="cookies"></uv-cookie-consent></div>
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
