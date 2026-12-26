<script setup lang="ts">
// Generated from registry/geojson-map/geojson-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Your own shapes on a street map: areas, lines and points from GeoJSON, coloured by kind, with a legend that shows or hides each kind. Pointing at a shape names it; clicking one fits the map to it and opens its card.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createGeojsonMap, type MapFeatureCollection, type MapKind, type LngLat, type MapInstance } from '@uispace/maps/geojson-map'

const props = defineProps<{ data: MapFeatureCollection; kinds?: MapKind[]; center?: LngLat; zoom?: number; selected?: string; mapStyle?: string }>()
const emit = defineEmits<{ select: [event: { id: string }]; viewportChange: [event: { center: LngLat; zoom: number; bearing: number }]; mapLoad: [event: { map: MapInstance }] }>()

const controller = createGeojsonMap({
  data: props.data,
  kinds: props.kinds,
  center: props.center,
  zoom: props.zoom,
  selected: props.selected,
  mapStyle: props.mapStyle,
  onSelect: (event) => emit('select', event),
  onViewportChange: (event) => emit('viewportChange', event),
  onMapLoad: (event) => emit('mapLoad', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.data, (value) => controller.setData(value))
watch(() => props.kinds, (value) => controller.setKinds(value))
watch(() => props.center, (value) => controller.setCenter(value))
watch(() => props.zoom, (value) => controller.setZoom(value))
watch(() => props.selected, (value) => controller.setSelected(value))
watch(() => props.mapStyle, (value) => controller.setMapStyle(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'geojson-map', controller: controller, agent: {'actions':{'select':'Open one feature: pass its id.','toggle':'Hide or show one kind of feature: pass the kind as in the legend.','zoomIn':'Zoom in.','zoomOut':'Zoom out.','fitAll':'Fit every feature in view.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="geojson-map" role="group" data-us="" ref="root" :aria-label="state.summary" :data-ready="state.ready ? '' : undefined">
    <div data-slot="geojson-map-canvas"></div>
    <div data-slot="geojson-map-legend" role="group" aria-label="Show or hide">
      <button v-for="k in state.legend" :key="k.id" type="button" :aria-pressed="k.shown ? 'true' : 'false'" @click="controller.toggle(k.id)" :style="{ '--c': k.color }">
        <i aria-hidden="true"></i>
        <span aria-hidden="true">{{ k.label }}</span>
        <small aria-hidden="true">{{ k.count }}</small>
        <span data-slot="sr-only">{{ k.name }}</span>
      </button>
    </div>
    <div data-slot="geojson-map-controls">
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
    <div v-if="state.tip" data-slot="geojson-map-tip" aria-hidden="true" :style="{ '--x': state.tip?.x ?? '0px', '--y': state.tip?.y ?? '0px' }">
      <b>{{ state.tip?.label ?? '' }}</b>
      <small>{{ state.tip?.kind ?? '' }}</small>
    </div>
    <div v-if="state.card" data-slot="geojson-map-card" role="group" :aria-label="state.card?.label ?? ''" :data-below="state.card?.below ? '' : undefined" :style="{ '--x': state.card?.x ?? '0px', '--y': state.card?.y ?? '0px' }">
      <small>{{ state.card?.kind ?? '' }}</small>
      <b>{{ state.card?.label ?? '' }}</b>
      <p v-if="state.card?.detail">{{ state.card?.detail ?? '' }}</p>
      <button type="button" data-slot="geojson-map-close" aria-label="Close" @click="controller.select('')">
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
      </button>
    </div>
    <small v-if="state.attribution" data-slot="geojson-map-attribution">{{ state.attribution }}</small>
  </div>
</template>
