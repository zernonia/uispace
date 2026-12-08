<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Sparkline from '@registry/vue/sparkline.vue'
import { sparkSets } from '../items'


</script>

<template>
  <Sparkline :data="sparkSets[0]" :label="'Signups this week'" />
</template>
