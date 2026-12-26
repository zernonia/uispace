<script setup lang="ts">
// Generated from registry/weather-card/weather-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A weather card with an animated sky (turning sun, falling rain, drifting snow), the temperature in °C or °F, and the next hours with a bar for how warm each is.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createWeatherCard, type Sky, type WeatherHour } from '@uispace/core/weather-card'

const props = defineProps<{ city: string; temp: number; sky: Sky; high: number; low: number; hours?: WeatherHour[]; unit?: 'c' | 'f' }>()

const controller = createWeatherCard({
  city: props.city,
  temp: props.temp,
  sky: props.sky,
  high: props.high,
  low: props.low,
  hours: props.hours,
  unit: props.unit,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.city, (value) => controller.setCity(value))
watch(() => props.temp, (value) => controller.setTemp(value))
watch(() => props.sky, (value) => controller.setSky(value))
watch(() => props.high, (value) => controller.setHigh(value))
watch(() => props.low, (value) => controller.setLow(value))
watch(() => props.hours, (value) => controller.setHours(value))
watch(() => props.unit, (value) => controller.setUnit(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'weather-card', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <article data-slot="weather-card" data-us="" ref="root" :data-sky="state.sky">
    <div data-slot="weather-card-sky" aria-hidden="true">
      <span data-slot="weather-card-sun"></span>
      <span data-slot="weather-card-cloud"></span>
      <i v-for="d in state.drops" :key="d.id" data-slot="weather-card-drop" :style="{ '--i': d.i }"></i>
    </div>
    <header data-slot="weather-card-head">
      <div><h3>{{ state.city }}</h3><p>{{ state.condition }}</p></div>
      <div data-slot="weather-card-unit" role="group" aria-label="Unit">
        <button type="button" :aria-pressed="state.c ? 'true' : 'false'" @click="controller.setUnitTo('c')">°C</button>
        <button type="button" :aria-pressed="state.f ? 'true' : 'false'" @click="controller.setUnitTo('f')">°F</button>
      </div>
    </header>
    <p data-slot="weather-card-temp">{{ state.temp }}</p>
    <p data-slot="weather-card-range">{{ state.range }}</p>
    <ol data-slot="weather-card-hours">
      <li v-for="h in state.hours" :key="h.id" :data-sky="h.sky" :style="{ '--warmth': h.warmth, '--i': h.i }">
        <small>{{ h.time }}</small>
        <span data-slot="weather-card-glyph" aria-hidden="true"></span>
        <span data-slot="weather-card-bar" aria-hidden="true"></span>
        <b>{{ h.temp }}</b>
      </li>
    </ol>
  </article>
</template>
