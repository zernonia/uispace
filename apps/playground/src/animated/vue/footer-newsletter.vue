<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FooterNewsletter from '@registry/vue/footer-newsletter.vue'
import { useLog } from '../../components/vue/log'
import { newsletterColumns } from '../items'

const log = useLog()

</script>

<template>
  <FooterNewsletter :brand="'uispace'" :tagline="'Motion-first components for every framework.'" :columns="newsletterColumns" :note="'Made in Kuala Lumpur'" :heading="'Get the monthly drop'" :text="'New components, blocks and the stories behind them. One email a month.'" @subscribe="(e) => log(`Subscribed ${e.email}`)" @navigate="(e) => log(`Go to ${e.label}`)" />
</template>
