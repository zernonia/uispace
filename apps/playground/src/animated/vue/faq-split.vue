<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FaqSplit from '@registry/vue/faq-split.vue'
import { faqs } from '../items'


</script>

<template>
  <FaqSplit :title="'Questions, answered'" :subtitle="'Can’t find what you need? Write to us and a person will reply.'" :items="faqs" />
</template>
