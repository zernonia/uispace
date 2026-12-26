<script setup lang="ts">
// Generated from registry/cluster-map/cluster-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Thousands of points on a street map, gathered into counted bubbles that split apart as you zoom: click a bubble to zoom to where it splits, click a point for its card; points are coloured by value in three steps.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createClusterMap, type MapPoint, type LngLat, type MapInstance } from '@uispace/maps/cluster-map'

const props = defineProps<{ points: MapPoint[]; center?: LngLat; zoom?: number; radius?: number; label?: string; format?: Intl.NumberFormatOptions; mapStyle?: string }>()
const emit = defineEmits<{ select: [event: { id: string }]; viewportChange: [event: { center: LngLat; zoom: number; bearing: number }]; mapLoad: [event: { map: MapInstance }] }>()

const controller = createClusterMap({
  points: props.points,
  center: props.center,
  zoom: props.zoom,
  radius: props.radius,
  label: props.label,
  format: props.format,
  mapStyle: props.mapStyle,
  onSelect: (event) => emit('select', event),
  onViewportChange: (event) => emit('viewportChange', event),
  onMapLoad: (event) => emit('mapLoad', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.points, (value) => controller.setPoints(value))
watch(() => props.center, (value) => controller.setCenter(value))
watch(() => props.zoom, (value) => controller.setZoom(value))
watch(() => props.radius, (value) => controller.setRadius(value))
watch(() => props.label, (value) => controller.setLabel(value))
watch(() => props.format, (value) => controller.setFormat(value))
watch(() => props.mapStyle, (value) => controller.setMapStyle(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'cluster-map', controller: controller, agent: {'actions':{'select':'Open one place: pass its id.','zoomIn':'Zoom in.','zoomOut':'Zoom out.','fitAll':'Fit every place in view.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="cluster-map" role="group" data-us="" ref="root" :aria-label="state.summary" :data-ready="state.ready ? '' : undefined">
    <div data-slot="cluster-map-canvas"></div>
    <div data-slot="cluster-map-legend">
      <p><b>{{ state.count }}</b><small>{{ state.label }}</small></p>
      <ol>
        <li v-for="l in state.legend" :key="l.id" :data-step="l.id"><i aria-hidden="true"></i><small>{{ l.label }}</small></li>
      </ol>
    </div>
    <div data-slot="cluster-map-controls">
      <button type="button" aria-label="Zoom in" @click="controller.zoomIn()">
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
      </button>
      <button type="button" aria-label="Zoom out" @click="controller.zoomOut()">
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M5 12h14"></path></svg>
      </button>
      <button type="button" aria-label="Show all" @click="controller.fitAll()">
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="M3 8V3h5"></path>
          <path d="M21 8V3h-5"></path>
          <path d="M3 16v5h5"></path>
          <path d="M21 16v5h-5"></path>
        </svg>
      </button>
    </div>
    <div v-if="state.card" data-slot="cluster-map-card" role="group" :aria-label="state.card?.label ?? ''" :data-below="state.card?.below ? '' : undefined" :style="{ '--x': state.card?.x ?? '0px', '--y': state.card?.y ?? '0px' }">
      <b>{{ state.card?.label ?? '' }}</b>
      <small>{{ state.card?.where ?? '' }}</small>
      <button type="button" data-slot="cluster-map-close" aria-label="Close" @click="controller.select('')">
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
      </button>
    </div>
    <small v-if="state.attribution" data-slot="cluster-map-attribution">{{ state.attribution }}</small>
  </div>
</template>
