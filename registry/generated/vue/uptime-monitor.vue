<script setup lang="ts">
// Generated from registry/uptime-monitor/uptime-monitor.spec.mjs: edit the spec, then run `pnpm generate`.
// A status map of edge locations, each pin coloured by its health, beside a list of every location with its latency and uptime; choosing one on the map or in the list opens it in both, with its last 90 days.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createUptimeMonitor, type EdgeRegion } from '@uispace/maps/blocks/uptime-monitor'
import Status from './status.vue'
import TileMap from './tile-map.vue'
import UptimeBars from './uptime-bars.vue'

const props = defineProps<{ heading?: string; subheading?: string; regions: EdgeRegion[]; selected?: string }>()
const emit = defineEmits<{ select: [event: { id: string }] }>()

const controller = createUptimeMonitor({
  heading: props.heading,
  subheading: props.subheading,
  regions: props.regions,
  selected: props.selected,
  onSelect: (event) => emit('select', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.regions, (value) => controller.setRegions(value))
watch(() => props.selected, (value) => controller.setSelected(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'uptime-monitor', controller: controller, agent: {'actions':{'select':'Choose a location, in the list and on the map: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="uptime-monitor" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="uptime-monitor-bar">
      <Status :status="state.overallStatus" :label="state.overall" />
      <small>{{ state.summary }}</small>
    </div>
    <div data-slot="uptime-monitor-grid">
      <article data-slot="block-panel" data-panel="map">
        <header data-slot="block-panel-head"><h3>Edge network</h3></header>
        <TileMap :markers="state.markers" :selected="state.selected" :zoom="0.85" :center="[30, 18]" @select="controller.fromMap($event.id)" />
      </article>
      <article data-slot="block-panel" data-panel="list">
        <header data-slot="block-panel-head"><h3>Locations</h3></header>
        <ul data-slot="uptime-monitor-list">
          <li v-for="r in state.rows" :key="r.id">
            <button type="button" :aria-pressed="r.on ? 'true' : 'false'" :data-status="r.status" @click="controller.select(r.id)">
              <i aria-hidden="true"></i>
              <span><b>{{ r.label }}</b><small>{{ r.word }}</small></span>
              <span data-slot="uptime-monitor-nums"><b>{{ r.latency }}</b><small>{{ r.uptime }}</small></span>
            </button>
          </li>
        </ul>
      </article>
    </div>
    <article data-slot="block-panel" data-panel="history">
      <header data-slot="block-panel-head"><h3>History</h3></header>
      <p data-slot="block-note">{{ state.historyTitle }}</p>
      <UptimeBars :services="state.services" />
    </article>
  </section>
</template>
