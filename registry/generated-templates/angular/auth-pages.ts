import { Component } from '@angular/core'
import { LoginCard } from './components/uiverse/login-card'
import { SignupSteps } from './components/uiverse/signup-steps'
import { NotFound } from './components/uiverse/not-found'
import { CookieConsent } from './components/uiverse/cookie-consent'
import { cookieKinds, loginProviders, lostLinks, signupPlans, signupRoles } from './content'

// Sign-in, sign-up and 404: The pages every app needs: a sign-in card, sign-up in three steps, a 404 that leans toward the pointer and a cookie notice.
@Component({
  selector: 'app-auth-pages',
  imports: [LoginCard, SignupSteps, NotFound, CookieConsent],
  template: `
    <main>
      <uv-login-card [providers]="loginProviders"></uv-login-card>
      <uv-signup-steps [title]="'Create your account'" [roles]="signupRoles" [plans]="signupPlans"></uv-signup-steps>
      <uv-not-found [title]="'This page drifted off'" [subtitle]="'The link may be old, or the page moved. Try a search, or start from one of these.'" [links]="lostLinks"></uv-not-found>
      <uv-cookie-consent [title]="'We use cookies'" [text]="'Some keep the site working; others help us understand what people use. You choose which.'" [kinds]="cookieKinds"></uv-cookie-consent>
    </main>
  `,
})
export class AuthPagesPage {
  protected readonly cookieKinds = cookieKinds
  protected readonly loginProviders = loginProviders
  protected readonly lostLinks = lostLinks
  protected readonly signupPlans = signupPlans
  protected readonly signupRoles = signupRoles
}
