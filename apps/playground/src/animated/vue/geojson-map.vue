<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import GeojsonMap from '@registry/vue/geojson-map.vue'
import { useLog } from '../../components/vue/log'
import { deliveryZones, zoneKinds } from '../items'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-map scene-tiles">
    <GeojsonMap :data="deliveryZones" :kinds="zoneKinds" @select="(e) => log(`Opened ${e.id}`)" />
  </div>
</template>
