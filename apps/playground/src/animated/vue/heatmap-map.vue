<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import HeatmapMap from '@registry/vue/heatmap-map.vue'
import { useLog } from '../../components/vue/log'
import { quakes, magnitude } from '../items'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-map scene-tiles">
    <HeatmapMap :points="quakes" :label="'Earthquakes'" :format="magnitude" :globe="true" @select="(e) => log(`Opened ${e.id}`)" />
  </div>
</template>
