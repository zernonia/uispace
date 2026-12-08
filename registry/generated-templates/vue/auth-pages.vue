<script setup lang="ts">
// Sign-in, sign-up and 404: The pages every app needs: a sign-in card, sign-up in three steps, a 404 that leans toward the pointer and a cookie notice.
import LoginCard from './components/uiverse/login-card.vue'
import SignupSteps from './components/uiverse/signup-steps.vue'
import NotFound from './components/uiverse/not-found.vue'
import CookieConsent from './components/uiverse/cookie-consent.vue'
import { cookieKinds, loginProviders, lostLinks, signupPlans, signupRoles } from './content'
</script>

<template>
  <main>
    <LoginCard :providers="loginProviders" />
    <SignupSteps :title="'Create your account'" :roles="signupRoles" :plans="signupPlans" />
    <NotFound :title="'This page drifted off'" :subtitle="'The link may be old, or the page moved. Try a search, or start from one of these.'" :links="lostLinks" />
    <CookieConsent :title="'We use cookies'" :text="'Some keep the site working; others help us understand what people use. You choose which.'" :kinds="cookieKinds" />
  </main>
</template>
