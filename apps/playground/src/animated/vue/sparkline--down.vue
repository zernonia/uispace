<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Sparkline from '@registry/vue/sparkline.vue'
import { sparkSets } from '../items'


</script>

<template>
  <div class="demo-scene scene-kpi">
    <span class="scene-who"><small>Open rate</small><b class="scene-big">24%</b><em class="scene-delta" data-down="">↓ 40%</em></span>
    <Sparkline :data="sparkSets[1]" :label="'Open rate'" />
  </div>
</template>
