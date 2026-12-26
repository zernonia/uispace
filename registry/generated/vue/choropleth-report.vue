<script setup lang="ts">
// Generated from registry/choropleth-report/choropleth-report.spec.mjs: edit the spec, then run `pnpm generate`.
// A metric by country on a choropleth, with tabs that switch the metric and the leading countries ranked beside the map.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createChoroplethReport, type GeoInput, type MapMetric } from '@uispace/maps/blocks/choropleth-report'
import PillTabs from './pill-tabs.vue'
import ChoroplethMap from './choropleth-map.vue'
import BarList from './bar-list.vue'

const props = defineProps<{ heading?: string; subheading?: string; geo: GeoInput; metrics: MapMetric[]; metric?: string; top?: number }>()
const emit = defineEmits<{ metricChange: [event: { id: string }] }>()

const controller = createChoroplethReport({
  heading: props.heading,
  subheading: props.subheading,
  geo: props.geo,
  metrics: props.metrics,
  metric: props.metric,
  top: props.top,
  onMetricChange: (event) => emit('metricChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.geo, (value) => controller.setGeo(value))
watch(() => props.metrics, (value) => controller.setMetrics(value))
watch(() => props.metric, (value) => controller.setMetric(value))
watch(() => props.top, (value) => controller.setTop(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'choropleth-report', controller: controller, agent: {'actions':{'metric':'Switch the metric on the map: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="choropleth-report" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="choropleth-report-bar">
      <PillTabs :items="state.tabs" :value="state.metricId" @change="controller.metric($event.item.id)" />
      <small>{{ state.best }}</small>
    </div>
    <div data-slot="choropleth-report-grid">
      <article data-slot="block-panel" data-panel="map">
        <header data-slot="block-panel-head">
          <h3>By country</h3>
          <small data-slot="block-note">{{ state.countries }}</small>
        </header>
        <ChoroplethMap :geo="state.geo" :data="state.data" :label="state.label" :format="state.format" :tint="state.tint" />
      </article>
      <article data-slot="block-panel" data-panel="rank">
        <header data-slot="block-panel-head"><h3>Leaders</h3></header>
        <p data-slot="block-note">{{ state.rankTitle }}</p>
        <BarList :data="state.top" :limit="state.topCount" :value-label="state.label" :format="state.format" />
      </article>
    </div>
  </section>
</template>
