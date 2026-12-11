<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Sparkline from '@registry/vue/sparkline.vue'
import { sparkSets } from '../items'


</script>

<template>
  <div class="demo-scene scene-kpi">
    <span class="scene-who"><small>Signups this week</small><b class="scene-big">1,284</b><em class="scene-delta">↑ 18%</em></span>
    <Sparkline :data="sparkSets[2]" :label="'Response time'" :tone="'neutral'" />
  </div>
</template>
