import { defineLoginCard } from './components/uiverse/login-card'
import { defineSignupSteps } from './components/uiverse/signup-steps'
import { defineNotFound } from './components/uiverse/not-found'
import { defineCookieConsent } from './components/uiverse/cookie-consent'
import { cookieKinds, loginProviders, lostLinks, signupPlans, signupRoles } from './content'

// Sign-in, sign-up and 404: The pages every app needs: a sign-in card, sign-up in three steps, a 404 that leans toward the pointer and a cookie notice.
export function mountAuthPagesPage(root: HTMLElement) {
  const main = document.createElement('main')
  defineLoginCard()
  const b0 = document.createElement('uv-login-card')
  Object.assign(b0, { providers: loginProviders })
  defineSignupSteps()
  const b1 = document.createElement('uv-signup-steps')
  Object.assign(b1, { title: 'Create your account' })
  Object.assign(b1, { roles: signupRoles })
  Object.assign(b1, { plans: signupPlans })
  defineNotFound()
  const b2 = document.createElement('uv-not-found')
  Object.assign(b2, { title: 'This page drifted off' })
  Object.assign(b2, { subtitle: 'The link may be old, or the page moved. Try a search, or start from one of these.' })
  Object.assign(b2, { links: lostLinks })
  defineCookieConsent()
  const b3 = document.createElement('uv-cookie-consent')
  Object.assign(b3, { title: 'We use cookies' })
  Object.assign(b3, { text: 'Some keep the site working; others help us understand what people use. You choose which.' })
  Object.assign(b3, { kinds: cookieKinds })
  main.append(b0, b1, b2, b3)
  root.append(main)
}
