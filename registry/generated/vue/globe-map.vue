<script setup lang="ts">
// Generated from registry/globe-map/globe-map.spec.mjs: edit the spec, then run `pnpm generate`.
// An orthographic Earth that turns slowly by itself: drag to spin it and fling to let it coast, places breathe on its face, arcs follow great circles with a light running along them, and choosing a place turns the globe to face it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createGlobeMap, type MapPoint, type GlobeArc, type GeoInput } from '@uispace/maps/globe-map'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ geo: GeoInput; markers?: MapPoint[]; arcs?: GlobeArc[]; object?: string; still?: boolean; speed?: number; format?: Intl.NumberFormatOptions; selected?: string; list?: boolean }>(), { still: undefined, list: undefined })
const emit = defineEmits<{ select: [event: { id: string }] }>()

const controller = createGlobeMap({
  geo: props.geo,
  markers: props.markers,
  arcs: props.arcs,
  object: props.object,
  still: props.still,
  speed: props.speed,
  format: props.format,
  selected: props.selected,
  list: props.list,
  onSelect: (event) => emit('select', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.geo, (value) => controller.setGeo(value))
watch(() => props.markers, (value) => controller.setMarkers(value))
watch(() => props.arcs, (value) => controller.setArcs(value))
watch(() => props.object, (value) => controller.setObject(value))
watch(() => props.still, (value) => controller.setStill(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
watch(() => props.format, (value) => controller.setFormat(value))
watch(() => props.selected, (value) => controller.setSelected(value))
watch(() => props.list, (value) => controller.setList(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'globe-map', controller: controller, agent: {'actions':{'focus':'Turn the globe to face a place and select it: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="globe-map" data-us="" ref="root" :data-dragging="state.dragging ? '' : undefined">
    <div data-slot="globe-map-plot" tabindex="0" role="application" aria-roledescription="map" :aria-label="state.summary">
      <canvas data-slot="globe-map-canvas" aria-hidden="true"></canvas>
      <div v-if="state.tip" data-slot="globe-map-tip" aria-hidden="true" :data-below="state.tip?.below ? '' : undefined" :style="{ '--x': state.tip?.x ?? '0%', '--y': state.tip?.y ?? '0%' }">
        <small>{{ state.tip?.label ?? '' }}</small>
        <b v-if="state.tip?.value">{{ state.tip?.value ?? '' }}</b>
      </div>
    </div>
    <ul v-if="state.list" data-slot="globe-map-places" aria-label="Places">
      <li v-for="m in state.markers" :key="m.id">
        <button type="button" data-slot="globe-map-place" :aria-pressed="m.selected ? 'true' : 'false'" :data-active="m.active ? '' : undefined" @click="controller.focus(m.id)">
          <i aria-hidden="true"></i>
          <span>{{ m.label }}</span>
          <b v-if="m.value">{{ m.value }}</b>
        </button>
      </li>
    </ul>
  </figure>
</template>
