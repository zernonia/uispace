<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Spotlight from '@registry/vue/spotlight.vue'
import { features } from '../items'


</script>

<template>
  <Spotlight :items="features.slice(0, 2)" />
</template>
