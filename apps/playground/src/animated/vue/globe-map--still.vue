<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import GlobeMap from '@registry/vue/globe-map.vue'
import { useLog } from '../../components/vue/log'
import { worldAtlas, offices, officeLinks, wholeNumber } from '../items'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-map scene-globe-map">
    <GlobeMap :geo="worldAtlas" :markers="offices" :arcs="officeLinks" :format="wholeNumber" :still="true" @select="(e) => log(`Facing ${e.id}`)" />
  </div>
</template>
