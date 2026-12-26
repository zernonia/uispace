<script setup lang="ts">
// Generated from registry/dot-map/dot-map.spec.mjs: edit the spec, then run `pnpm generate`.
// The land as a grid of dots with places glowing on it, each sized by its value and breathing: pointing at one shows its value, the busiest are listed beside the map, and a place that grows flashes.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDotMap, type MapPoint, type GeoInput, type MapProjection } from '@uispace/maps/dot-map'

const props = defineProps<{ geo: GeoInput; points?: MapPoint[]; object?: string; projection?: MapProjection; spacing?: number; top?: number; label?: string; format?: Intl.NumberFormatOptions }>()

const controller = createDotMap({
  geo: props.geo,
  points: props.points,
  object: props.object,
  projection: props.projection,
  spacing: props.spacing,
  top: props.top,
  label: props.label,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.geo, (value) => controller.setGeo(value))
watch(() => props.points, (value) => controller.setPoints(value))
watch(() => props.object, (value) => controller.setObject(value))
watch(() => props.projection, (value) => controller.setProjection(value))
watch(() => props.spacing, (value) => controller.setSpacing(value))
watch(() => props.top, (value) => controller.setTop(value))
watch(() => props.label, (value) => controller.setLabel(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dot-map', controller: controller, agent: {'actions':{'highlight':'Show one place’s value by its index; -1 clears it.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="dot-map" data-us="" ref="root" :data-shown="state.shown ? '' : undefined">
    <div data-slot="dot-map-plot" tabindex="0" role="application" aria-roledescription="map" :aria-label="state.summary" :style="{ '--ratio': state.ratio }">
      <svg data-slot="dot-map-svg" aria-hidden="true" :viewBox="state.box">
        <path data-slot="dot-map-dots" :d="state.dots"></path>
        <g v-for="p in state.places" :key="p.key" data-slot="dot-map-place" :data-index="p.index" :data-active="p.active ? '' : undefined" :data-flash="p.flash ? '' : undefined" :style="{ '--delay': p.delay }">
          <circle data-slot="dot-map-hit" r="12" :cx="p.x" :cy="p.y"></circle>
          <circle data-slot="dot-map-ring" :cx="p.x" :cy="p.y" :r="p.r"></circle>
          <circle data-slot="dot-map-dot" :cx="p.x" :cy="p.y" :r="p.r"></circle>
        </g>
      </svg>
      <div v-if="state.tip" data-slot="dot-map-tip" aria-hidden="true" :data-below="state.tip?.below ? '' : undefined" :style="{ '--x': state.tip?.x ?? '0%', '--y': state.tip?.y ?? '0%' }">
        <small>{{ state.tip?.label ?? '' }}</small>
        <b>{{ state.tip?.value ?? '' }}</b>
      </div>
    </div>
    <figcaption v-if="state.ranked.length" data-slot="dot-map-side">
      <p><small>{{ state.label }}</small><b>{{ state.total }}</b></p>
      <ol>
        <li v-for="r in state.ranked" :key="r.id" :data-active="r.active ? '' : undefined" :style="{ '--share': r.share }"><span>{{ r.label }}</span><b>{{ r.value }}</b></li>
      </ol>
    </figcaption>
  </figure>
</template>
