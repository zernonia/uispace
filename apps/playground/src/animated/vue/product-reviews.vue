<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ProductReviews from '@registry/vue/product-reviews.vue'
import { useLog } from '../../components/vue/log'
import { reviewItems } from '../items'

const log = useLog()

</script>

<template>
  <ProductReviews :heading="'What people say'" :subheading="'Tap a row of stars to read just those.'" :reviews="reviewItems" @filter="(e) => log(e.stars ? `${e.stars} stars` : 'All reviews')" />
</template>
