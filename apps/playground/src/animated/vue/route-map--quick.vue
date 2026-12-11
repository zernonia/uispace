<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import RouteMap from '@registry/vue/route-map.vue'
import { useLog } from '../../components/vue/log'
import { deliveryRoutes, deliveryStops } from '../items'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-map scene-tiles">
    <RouteMap :routes="deliveryRoutes" :stops="deliveryStops" :playback="5" @select="(e) => log(`Route ${e.id}`)" @arrive="(e) => log('Arrived')" />
  </div>
</template>
