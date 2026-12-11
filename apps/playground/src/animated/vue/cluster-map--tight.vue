<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ClusterMap from '@registry/vue/cluster-map.vue'
import { useLog } from '../../components/vue/log'
import { quakes, magnitude } from '../items'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-map scene-tiles">
    <ClusterMap :points="quakes" :label="'Earthquakes'" :format="magnitude" :radius="30" @select="(e) => log(`Opened ${e.id}`)" />
  </div>
</template>
