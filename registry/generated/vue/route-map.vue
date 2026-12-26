<script setup lang="ts">
// Generated from registry/route-map/route-map.spec.mjs: edit the spec, then run `pnpm generate`.
// A trip on a street map with its alternatives: choose a route on the map or in the list, then play to send a vehicle along it while the part behind it fades and the time and distance left count down.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createRouteMap, type MapRoute, type MapMarker, type LngLat, type MapInstance } from '@uispace/maps/route-map'

const props = defineProps<{ routes: MapRoute[]; stops?: MapMarker[]; selected?: string; mapStyle?: string; playback?: number }>()
const emit = defineEmits<{ select: [event: { id: string }]; arrive: [event: { id: string }]; viewportChange: [event: { center: LngLat; zoom: number; bearing: number }]; mapLoad: [event: { map: MapInstance }] }>()

const controller = createRouteMap({
  routes: props.routes,
  stops: props.stops,
  selected: props.selected,
  mapStyle: props.mapStyle,
  playback: props.playback,
  onSelect: (event) => emit('select', event),
  onArrive: (event) => emit('arrive', event),
  onViewportChange: (event) => emit('viewportChange', event),
  onMapLoad: (event) => emit('mapLoad', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.routes, (value) => controller.setRoutes(value))
watch(() => props.stops, (value) => controller.setStops(value))
watch(() => props.selected, (value) => controller.setSelected(value))
watch(() => props.mapStyle, (value) => controller.setMapStyle(value))
watch(() => props.playback, (value) => controller.setPlayback(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'route-map', controller: controller, agent: {'actions':{'select':'Open one stop: pass its id.','play':'Play the trip along the route.','pause':'Pause the trip.','toggle':'Play the trip, or pause it.','seek':'Jump along the route: pass 0 (start) to 1 (end).','fit':'Fit the whole route in view.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="route-map" role="group" data-us="" ref="root" :aria-label="state.summary" :data-ready="state.ready ? '' : undefined" :data-playing="state.playing ? '' : undefined">
    <div data-slot="route-map-canvas"></div>
    <div data-slot="route-map-panel">
      <div data-slot="route-map-trip">
        <button type="button" data-slot="route-map-play" :aria-label="state.playing ? 'Pause' : state.done ? 'Play again' : 'Play'" @click="controller.toggle()">
          <svg v-if="state.playing" viewBox="0 0 24 24" aria-hidden="true" data-icon="">
            <path d="M7 4h3v16H7Z"></path>
            <path d="M14 4h3v16h-3Z"></path>
          </svg>
          <svg v-if="!state.playing" viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M7 4v16l13-8Z"></path></svg>
        </button>
        <p aria-live="polite">
          <b>{{ state.eta }}</b>
          <small>{{ state.done ? 'Arrived' : state.left + ' to go' }}</small>
        </p>
        <div data-slot="route-map-progress" role="progressbar" aria-label="Trip" :aria-valuenow="state.percent" :style="{ '--p': state.progress }"><i></i></div>
      </div>
      <ul data-slot="route-map-routes" aria-label="Routes">
        <li v-for="r in state.routes" :key="r.id">
          <button type="button" data-slot="route-map-route" :aria-pressed="r.selected ? 'true' : 'false'" @click="controller.select(r.id)">
            <span>{{ r.label }}</span>
            <b>{{ r.time }}</b>
            <small>{{ r.distance + (r.extra ? ' · ' + r.extra : '') }}</small>
          </button>
        </li>
      </ul>
    </div>
    <small v-if="state.attribution" data-slot="route-map-attribution">{{ state.attribution }}</small>
  </div>
</template>
