<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import WeatherCard from '@registry/vue/weather-card.vue'
import { forecast, forecastSun } from '../items'

const sky = ref('sun')
</script>

<template>
  <div data-slot="stack">
    <WeatherCard :city="'Kuala Lumpur'" :temp="31" :sky="sky" :high="33" :low="25" :hours="forecastSun" />
    <div data-slot="controls"><button type="button" @click="sky = ({ rain: 'sun', sun: 'snow', snow: 'storm', storm: 'cloud', cloud: 'rain' })[sky]">Change the sky</button></div>
  </div>
</template>
