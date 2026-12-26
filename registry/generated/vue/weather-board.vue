<script setup lang="ts">
// Generated from registry/weather-board/weather-board.spec.mjs: edit the spec, then run `pnpm generate`.
// Weather for a few cities: pick one for its weather card and a chart of the hours ahead.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createWeatherBoard, type CityWeather } from '@uispace/core/blocks/weather-board'
import PillTabs from './pill-tabs.vue'
import WeatherCard from './weather-card.vue'
import LineChart from './line-chart.vue'

const props = defineProps<{ heading?: string; subheading?: string; cities: CityWeather[]; unit?: 'c' | 'f'; city?: string }>()
const emit = defineEmits<{ cityChange: [event: { id: string }] }>()

const controller = createWeatherBoard({
  heading: props.heading,
  subheading: props.subheading,
  cities: props.cities,
  unit: props.unit,
  city: props.city,
  onCityChange: (event) => emit('cityChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.cities, (value) => controller.setCities(value))
watch(() => props.unit, (value) => controller.setUnit(value))
watch(() => props.city, (value) => controller.setCity(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'weather-board', controller: controller, agent: {'actions':{'city':'Show a city’s weather: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="weather-board" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <PillTabs :items="state.tabs" :value="state.cityId" @change="controller.city($event.item.id)" />
    <div data-slot="weather-board-grid">
      <WeatherCard :city="state.city" :temp="state.temp" :sky="state.sky" :high="state.high" :low="state.low" :hours="state.hours" :unit="state.unit" />
      <article data-slot="block-panel" data-panel="hours">
        <header data-slot="block-panel-head"><h3>Next hours</h3></header>
        <LineChart :data="state.temps" />
        <p data-slot="block-note">{{ state.summary }}</p>
      </article>
    </div>
  </section>
</template>
