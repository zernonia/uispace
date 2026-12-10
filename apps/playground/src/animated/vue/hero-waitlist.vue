<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import HeroWaitlist from '@registry/vue/hero-waitlist.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <HeroWaitlist :heading="'Motion that ships to every framework'" :subheading="'uiverse adds new blocks and templates every month. Join the list for early access and launch pricing.'" :badge="'Templates are coming in January'" :count="2418" :avatars="['MC', 'JW', 'PN', 'KM', 'AL']" @join="(e) => log(`Joined as #${e.position}`)" />
</template>
