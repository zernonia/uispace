<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import ChoroplethMap from '@registry/vue/choropleth-map.vue'
import { worldAtlas, lifeExpectancy, lifeExpectancyLater, wholeNumber } from '../items'

const data = ref(lifeExpectancy)
</script>

<template>
  <div class="demo-scene scene-map">
    <div class="scene-chart-head"><span><small>Life expectancy at birth</small><b>73.4 years</b></span><span class="scene-range">Three bands</span></div>
    <div data-slot="stack">
      <ChoroplethMap :geo="worldAtlas" :data="data" :label="'Years'" :format="wholeNumber" :projection="'natural-earth'" :steps="3" />
      <div data-slot="controls"><button type="button" @click="data = data[0].value === lifeExpectancy[0].value ? lifeExpectancyLater : lifeExpectancy">New data</button></div>
    </div>
  </div>
</template>
