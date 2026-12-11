<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import TileMap from '@registry/vue/tile-map.vue'
import { useLog } from '../../components/vue/log'
import { cafes } from '../items'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-map scene-tiles">
    <TileMap :markers="cafes" @select="(e) => log(`Opened ${e.id}`)" />
  </div>
</template>
