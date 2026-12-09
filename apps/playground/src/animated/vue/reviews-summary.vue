<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ReviewsSummary from '@registry/vue/reviews-summary.vue'
import { useLog } from '../../components/vue/log'
import { productReviews } from '../items'

const log = useLog()

</script>

<template>
  <ReviewsSummary :reviews="productReviews" @helpful="(e) => log(`Helpful: ${e.id}`)" />
</template>
