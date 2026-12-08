<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FaqSearch from '@registry/vue/faq-search.vue'
import { faqs } from '../items'


</script>

<template>
  <FaqSearch :title="'How can we help?'" :subtitle="'Search the questions people ask most.'" :items="faqs" />
</template>
