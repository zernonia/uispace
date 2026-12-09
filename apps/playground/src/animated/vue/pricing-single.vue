<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import PricingSingle from '@registry/vue/pricing-single.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <PricingSingle :plan="'Team'" :text="'Everything in uiverse Pro for the whole team: WebGL scenes, every block and template, and updates for as long as you stay.'" :monthly="24" :yearly="19" :features="['All 240+ components', 'Every block and template', 'WebGL and Three.js scenes', 'Figma kit', 'Priority support']" @choose="(e) => log(`${e.seats} seats, ${e.yearly ? 'yearly' : 'monthly'}: $${e.total}/mo`)" />
</template>
