<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import HoverPreview from '@registry/vue/hover-preview.vue'
import { projects } from '../items'


</script>

<template>
  <HoverPreview :items="projects.slice(0, 2)" />
</template>
