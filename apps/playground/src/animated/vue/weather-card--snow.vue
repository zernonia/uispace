<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import WeatherCard from '@registry/vue/weather-card.vue'
import { forecast, forecastSnow } from '../items'

const sky = ref('snow')
</script>

<template>
  <div data-slot="stack">
    <WeatherCard :city="'Reykjavík'" :temp="-2" :sky="sky" :high="0" :low="-5" :hours="forecastSnow" :unit="'f'" />
    <div data-slot="controls"><button type="button" @click="sky = ({ rain: 'sun', sun: 'snow', snow: 'storm', storm: 'cloud', cloud: 'rain' })[sky]">Change the sky</button></div>
  </div>
</template>
