<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FooterNewsletter from '@registry/vue/footer-newsletter.vue'
import { useLog } from '../../components/vue/log'
import { newsletterColumns } from '../items'

const log = useLog()

</script>

<template>
  <FooterNewsletter :brand="'uiverse'" :tagline="'Motion-first components for every framework.'" :columns="newsletterColumns" :note="'Made in Kuala Lumpur'" @subscribe="(e) => log(`Subscribed ${e.email}`)" @navigate="(e) => log(`Go to ${e.label}`)" />
</template>
