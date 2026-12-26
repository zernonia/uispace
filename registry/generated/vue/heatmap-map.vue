<script setup lang="ts">
// Generated from registry/heatmap-map/heatmap-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Where points crowd together, as heat on a street map or a globe: far out they melt into density weighted by value; zoom in and the heat gives way to the points themselves, and a click opens a point’s card.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createHeatmapMap, type MapPoint, type LngLat, type MapInstance } from '@uispace/maps/heatmap-map'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ points: MapPoint[]; center?: LngLat; zoom?: number; globe?: boolean; radius?: number; label?: string; format?: Intl.NumberFormatOptions; mapStyle?: string }>(), { globe: undefined })
const emit = defineEmits<{ select: [event: { id: string }]; viewportChange: [event: { center: LngLat; zoom: number; bearing: number }]; mapLoad: [event: { map: MapInstance }] }>()

const controller = createHeatmapMap({
  points: props.points,
  center: props.center,
  zoom: props.zoom,
  globe: props.globe,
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
watch(() => props.globe, (value) => controller.setGlobe(value))
watch(() => props.radius, (value) => controller.setRadius(value))
watch(() => props.label, (value) => controller.setLabel(value))
watch(() => props.format, (value) => controller.setFormat(value))
watch(() => props.mapStyle, (value) => controller.setMapStyle(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'heatmap-map', controller: controller, agent: {'actions':{'select':'Open one point: pass its id.','zoomIn':'Zoom in.','zoomOut':'Zoom out.','showPoints':'Zoom in to where single points show, around the densest spot.','fitAll':'Fit every point in view.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="heatmap-map" role="group" data-us="" ref="root" :aria-label="state.summary" :data-ready="state.ready ? '' : undefined" :data-globe="state.globe ? '' : undefined">
    <div data-slot="heatmap-map-canvas"></div>
    <div data-slot="heatmap-map-legend">
      <p><b>{{ state.count }}</b><small>{{ state.label }}</small></p>
      <div data-slot="heatmap-map-scale" aria-hidden="true">
        <i v-for="s in state.steps" :key="s.id" :data-step="s.id"></i>
      </div>
      <p data-slot="heatmap-map-ends">
        <small>{{ state.low }}</small>
        <small>{{ state.mode }}</small>
        <small>{{ state.high }}</small>
      </p>
    </div>
    <div data-slot="heatmap-map-controls">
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
    <div v-if="state.card" data-slot="heatmap-map-card" role="group" :aria-label="state.card?.label ?? ''" :data-below="state.card?.below ? '' : undefined" :style="{ '--x': state.card?.x ?? '0px', '--y': state.card?.y ?? '0px' }">
      <b>{{ state.card?.label ?? '' }}</b>
      <small>{{ state.card?.where ?? '' }}</small>
      <button type="button" data-slot="heatmap-map-close" aria-label="Close" @click="controller.select('')">
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
      </button>
    </div>
    <small v-if="state.attribution" data-slot="heatmap-map-attribution">{{ state.attribution }}</small>
  </div>
</template>
