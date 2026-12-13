<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Sign-in, sign-up and 404: Tally’s account pages: a sign-in card, sign-up in three steps, a 404 that leans toward the pointer and a cookie notice, all in the brand’s green.
import LoginCard from '@registry/vue/login-card.vue'
import SignupSteps from '@registry/vue/signup-steps.vue'
import NotFound from '@registry/vue/not-found.vue'
import CookieConsent from '@registry/vue/cookie-consent.vue'
import { cookies, lost, plans, providers, roles, theme } from '../template-content/auth-pages'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="auth-pages" data-us-scheme="light" :style="theme">
      <div data-slot="template-section"><LoginCard :providers="providers" :heading="'Welcome back to Tally'" :subtitle="'Your clients are waiting to pay you.'" /></div>
      <div data-slot="template-section"><SignupSteps :title="'Start your free month'" :roles="roles" :plans="plans" /></div>
      <div data-slot="template-section"><NotFound :title="'This invoice wandered off'" :subtitle="'The link may be old, or it was deleted. These usually help.'" :links="lost" /></div>
      <div data-slot="template-section"><CookieConsent :title="'Two kinds of cookie'" :text="'One keeps you signed in. The other tells us which screens confuse people. You choose.'" :kinds="cookies" /></div>
    </main>
  </div>
</template>
