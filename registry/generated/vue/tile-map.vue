<script setup lang="ts">
// Generated from registry/tile-map/tile-map.spec.mjs: edit the spec, then run `pnpm generate`.
// A real street map you can drag, pinch and turn (MapLibre on CARTO basemaps, light or dark with the page) with markers on it: choosing one flies to it and opens its card, and the buttons zoom, point north again and fit every marker in view.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createTileMap, type MapMarker, type LngLat, type MapInstance } from '@uispace/maps/tile-map'

const props = defineProps<{ markers?: MapMarker[]; center?: LngLat; zoom?: number; selected?: string; mapStyle?: string }>()
const emit = defineEmits<{ select: [event: { id: string }]; viewportChange: [event: { center: LngLat; zoom: number; bearing: number }]; mapLoad: [event: { map: MapInstance }] }>()

const controller = createTileMap({
  markers: props.markers,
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

watch(() => props.markers, (value) => controller.setMarkers(value))
watch(() => props.center, (value) => controller.setCenter(value))
watch(() => props.zoom, (value) => controller.setZoom(value))
watch(() => props.selected, (value) => controller.setSelected(value))
watch(() => props.mapStyle, (value) => controller.setMapStyle(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'tile-map', controller: controller, agent: {'actions':{'select':'Open one place: pass its id.','zoomIn':'Zoom in.','zoomOut':'Zoom out.','north':'Point the map north again.','fitAll':'Fit every place in view.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="tile-map" role="group" data-us="" ref="root" :aria-label="state.summary" :data-ready="state.ready ? '' : undefined">
    <div data-slot="tile-map-canvas"></div>
    <div data-slot="tile-map-controls">
      <button type="button" aria-label="Zoom in" :disabled="state.zoomedIn" @click="controller.zoomIn()">
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
      </button>
      <button type="button" aria-label="Zoom out" :disabled="state.zoomedOut" @click="controller.zoomOut()">
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M5 12h14"></path></svg>
      </button>
      <button type="button" data-slot="tile-map-compass" aria-label="Point north" :data-rotated="state.rotated ? '' : undefined" @click="controller.north()" :style="{ '--bearing': state.bearing }">
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="M12 3 16 12H8Z"></path>
          <path d="M8 12h8l-4 9Z"></path>
        </svg>
      </button>
      <button type="button" aria-label="Show all places" @click="controller.fitAll()">
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="M3 8V3h5"></path>
          <path d="M21 8V3h-5"></path>
          <path d="M3 16v5h5"></path>
          <path d="M21 16v5h-5"></path>
        </svg>
      </button>
    </div>
    <div v-if="state.card" data-slot="tile-map-card" role="group" :aria-label="state.card?.label ?? ''" :data-below="state.card?.below ? '' : undefined" :style="{ '--x': state.card?.x ?? '0px', '--y': state.card?.y ?? '0px' }">
      <b>{{ state.card?.label ?? '' }}</b>
      <small v-if="state.card?.detail">{{ state.card?.detail ?? '' }}</small>
      <button type="button" data-slot="tile-map-close" aria-label="Close" @click="controller.select('')">
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
      </button>
    </div>
    <small v-if="state.attribution" data-slot="tile-map-attribution">{{ state.attribution }}</small>
  </div>
</template>
