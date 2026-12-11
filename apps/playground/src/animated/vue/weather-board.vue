<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import WeatherBoard from '@registry/vue/weather-board.vue'
import { useLog } from '../../components/vue/log'
import { weatherCities } from '../items'

const log = useLog()

</script>

<template>
  <WeatherBoard :heading="'Weather'" :subheading="'Where the team is today.'" :cities="weatherCities" @city-change="(e) => log(`City: ${e.id}`)" />
</template>
