<script setup lang="ts">
// Generated from registry/analytics-map/analytics-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Live visitors on a dot map of the world, with headline figures, the top countries and the split by device; while live, a visitor arrives every few seconds and lights up where they are.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createAnalyticsMap, type MapPoint, type GeoInput, type BarListItem, type DonutDatum, type VisitorFigure } from '@uispace/maps/blocks/analytics-map'
import StatCard from './stat-card.vue'
import DotMap from './dot-map.vue'
import BarList from './bar-list.vue'
import DonutChart from './donut-chart.vue'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ heading?: string; subheading?: string; geo: GeoInput; visitors: MapPoint[]; countries?: BarListItem[]; devices?: DonutDatum[]; figures?: VisitorFigure[]; live?: boolean }>(), { live: undefined })
const emit = defineEmits<{ visit: [event: { id: string }] }>()

const controller = createAnalyticsMap({
  heading: props.heading,
  subheading: props.subheading,
  geo: props.geo,
  visitors: props.visitors,
  countries: props.countries,
  devices: props.devices,
  figures: props.figures,
  live: props.live,
  onVisit: (event) => emit('visit', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.geo, (value) => controller.setGeo(value))
watch(() => props.visitors, (value) => controller.setVisitors(value))
watch(() => props.countries, (value) => controller.setCountries(value))
watch(() => props.devices, (value) => controller.setDevices(value))
watch(() => props.figures, (value) => controller.setFigures(value))
watch(() => props.live, (value) => controller.setLive(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'analytics-map', controller: controller, agent: {'actions':{'visit':'Add one more visitor to the map (a demo of live traffic).'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="analytics-map" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <ul data-slot="analytics-map-figures">
      <li v-for="f in state.figures" :key="f.id">
        <StatCard period="yesterday" :label="f.label" :value="f.value" :previous="f.previous" :points="f.points" />
      </li>
    </ul>
    <div data-slot="analytics-map-grid">
      <article data-slot="block-panel" data-panel="map">
        <header data-slot="block-panel-head">
          <h3>Visitors right now</h3>
          <span data-slot="analytics-map-live" :data-on="state.live ? '' : undefined"><i aria-hidden="true"></i>{{ state.liveLabel }}</span>
        </header>
        <DotMap label="Online" :geo="state.geo" :points="state.points" />
      </article>
      <div data-slot="analytics-map-side">
        <article data-slot="block-panel" data-panel="countries">
          <header data-slot="block-panel-head"><h3>Top countries</h3></header>
          <BarList value-label="Visitors" :data="state.countries" :limit="6" />
        </article>
        <article data-slot="block-panel" data-panel="devices">
          <header data-slot="block-panel-head"><h3>Devices</h3></header>
          <DonutChart label="Sessions" :data="state.devices" />
        </article>
      </div>
    </div>
  </section>
</template>
