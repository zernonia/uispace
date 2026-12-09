<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import RatingSummary from '@registry/vue/rating-summary.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <RatingSummary :counts="[812, 241, 64, 19, 23]" @filter="(e) => log(e.stars ? `Showing ${e.stars}-star reviews` : 'Showing every review')" />
</template>
