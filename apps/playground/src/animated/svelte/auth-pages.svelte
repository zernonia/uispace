<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Sign-in, sign-up and 404: Tally’s account pages: a sign-in card, sign-up in three steps, a 404 that leans toward the pointer and a cookie notice, all in the brand’s green.
  import LoginCard from '@registry/svelte/login-card.svelte'
  import SignupSteps from '@registry/svelte/signup-steps.svelte'
  import NotFound from '@registry/svelte/not-found.svelte'
  import CookieConsent from '@registry/svelte/cookie-consent.svelte'
  import { cookies, lost, plans, providers, roles, themeStyle } from '../template-content/auth-pages'
</script>

<div data-slot="template-page">
  <main data-template="auth-pages" data-us-scheme="light" style={themeStyle}>
    <div data-slot="template-section"><LoginCard heading={'Welcome back to Tally'} subtitle={'Your clients are waiting to pay you.'} providers={providers} /></div>
    <div data-slot="template-section"><SignupSteps title={'Start your free month'} roles={roles} plans={plans} /></div>
    <div data-slot="template-section"><NotFound title={'This invoice wandered off'} subtitle={'The link may be old, or it was deleted. These usually help.'} links={lost} /></div>
    <div data-slot="template-section"><CookieConsent title={'Two kinds of cookie'} text={'One keeps you signed in. The other tells us which screens confuse people. You choose.'} kinds={cookies} /></div>
  </main>
</div>
