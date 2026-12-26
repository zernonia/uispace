<script setup lang="ts">
// Generated from registry/logistics-network/logistics-network.spec.mjs: edit the spec, then run `pnpm generate`.
// Freight between a country’s hubs on a flow map, each lane as thick as its volume, with the network’s figures and its busiest lanes in a sidebar.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createLogisticsNetwork, type MapPoint, type MapFlow, type GeoInput, type NetworkFigure } from '@uispace/maps/blocks/logistics-network'
import FlowMap from './flow-map.vue'
import BarList from './bar-list.vue'

const props = defineProps<{ heading?: string; subheading?: string; geo: GeoInput; hubs: MapPoint[]; lanes: MapFlow[]; figures?: NetworkFigure[]; unit?: string }>()

const controller = createLogisticsNetwork({
  heading: props.heading,
  subheading: props.subheading,
  geo: props.geo,
  hubs: props.hubs,
  lanes: props.lanes,
  figures: props.figures,
  unit: props.unit,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.geo, (value) => controller.setGeo(value))
watch(() => props.hubs, (value) => controller.setHubs(value))
watch(() => props.lanes, (value) => controller.setLanes(value))
watch(() => props.figures, (value) => controller.setFigures(value))
watch(() => props.unit, (value) => controller.setUnit(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'logistics-network', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="logistics-network" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="logistics-network-grid">
      <article data-slot="block-panel" data-panel="map">
        <header data-slot="block-panel-head"><h3>Lanes this week</h3></header>
        <FlowMap projection="mercator" :geo="state.geo" :points="state.hubs" :flows="state.lanes" :label="state.unit" />
      </article>
      <aside data-slot="logistics-network-side" aria-label="Network figures">
        <dl data-slot="block-figures" data-cards="">
          <div v-for="f in state.figures" :key="f.id">
            <dt>{{ f.label }}</dt>
            <dd>{{ f.value }}<small v-if="f.note">{{ f.note }}</small></dd>
          </div>
        </dl>
        <article data-slot="block-panel" data-panel="lanes">
          <header data-slot="block-panel-head"><h3>Busiest lanes</h3></header>
          <BarList :data="state.busiest" :value-label="state.unit" :limit="6" />
        </article>
      </aside>
    </div>
  </section>
</template>
