<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import CookieConsent from '@registry/vue/cookie-consent.vue'
import { useLog } from '../../components/vue/log'
import { cookieKinds } from '../items'

const log = useLog()

</script>

<template>
  <CookieConsent :title="'We use cookies'" :text="'Some keep the site working; others help us understand what people use. You choose which.'" :kinds="cookieKinds" @decide="(e) => log(`Accepted ${e.accepted.join(', ') || 'none'}`)" />
</template>
