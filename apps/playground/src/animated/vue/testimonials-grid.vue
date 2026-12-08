<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import TestimonialsGrid from '@registry/vue/testimonials-grid.vue'
import { reviews } from '../items'


</script>

<template>
  <TestimonialsGrid :title="'What people say'" :subtitle="'Reviews from teams using uiverse in production.'" :items="reviews" />
</template>
