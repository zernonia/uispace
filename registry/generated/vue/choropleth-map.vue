<script setup lang="ts">
// Generated from registry/choropleth-map/choropleth-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Regions filled by value in stepped shades of one colour, with a legend of the steps: the region under the pointer shows its value, a click zooms in on it, and the arrows walk the map west to east.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createChoroplethMap, type MapValue, type GeoInput, type MapProjection } from '@uispace/maps/choropleth-map'

const props = defineProps<{ geo: GeoInput; data?: MapValue[]; object?: string; projection?: MapProjection; steps?: number; label?: string; format?: Intl.NumberFormatOptions; tint?: string }>()

const controller = createChoroplethMap({
  geo: props.geo,
  data: props.data,
  object: props.object,
  projection: props.projection,
  steps: props.steps,
  label: props.label,
  format: props.format,
  tint: props.tint,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.geo, (value) => controller.setGeo(value))
watch(() => props.data, (value) => controller.setData(value))
watch(() => props.object, (value) => controller.setObject(value))
watch(() => props.projection, (value) => controller.setProjection(value))
watch(() => props.steps, (value) => controller.setSteps(value))
watch(() => props.label, (value) => controller.setLabel(value))
watch(() => props.format, (value) => controller.setFormat(value))
watch(() => props.tint, (value) => controller.setTint(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'choropleth-map', controller: controller, agent: {'actions':{'zoom':'Zoom in on a region by its index; -1 zooms back out.','reset':'Zoom back out to the whole map.','highlight':'Show one region’s value by its index; -1 clears it.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="choropleth-map" data-us="" ref="root" :data-shown="state.shown ? '' : undefined" :data-zoomed="state.zoomed ? '' : undefined">
    <div data-slot="choropleth-map-plot" tabindex="0" role="application" aria-roledescription="map" :aria-label="state.summary" :style="{ '--ratio': state.ratio }">
      <svg data-slot="choropleth-map-svg" aria-hidden="true" :viewBox="state.box">
        <g data-slot="choropleth-map-view" :style="{ '--x': state.view.x, '--y': state.view.y, '--k': state.view.k }">
          <path v-for="a in state.areas" :key="a.id" data-slot="choropleth-map-area" :d="a.d" :data-index="a.index" :data-active="a.active ? '' : undefined" :data-dim="a.dim ? '' : undefined" :data-empty="a.has ? undefined : ''" :style="{ '--c': a.color }"></path>
        </g>
      </svg>
      <button v-if="state.zoomed" type="button" data-slot="choropleth-map-reset" @click="controller.reset()">{{ 'Zoom out' }}</button>
      <div v-if="state.tip" data-slot="choropleth-map-tip" aria-hidden="true" :data-below="state.tip?.below ? '' : undefined" :style="{ '--x': state.tip?.x ?? '0%', '--y': state.tip?.y ?? '0%' }">
        <small>{{ state.tip?.label ?? '' }}</small>
        <b>{{ state.tip?.value ?? '' }}</b>
      </div>
    </div>
    <figcaption data-slot="choropleth-map-legend">
      <span>{{ state.label }}</span>
      <ol>
        <li v-for="l in state.legend" :key="l.id" :style="{ '--c': l.color }"><i aria-hidden="true"></i><small>{{ l.label }}</small></li>
      </ol>
    </figcaption>
  </figure>
</template>
