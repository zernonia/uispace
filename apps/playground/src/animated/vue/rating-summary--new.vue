<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import RatingSummary from '@registry/vue/rating-summary.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <RatingSummary :counts="[3, 1, 0, 0, 1]" :label="'5 reviews'" @filter="(e) => log(e.stars ? `Showing ${e.stars}-star reviews` : 'Showing every review')" />
</template>
