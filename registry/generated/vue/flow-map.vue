<script setup lang="ts">
// Generated from registry/flow-map/flow-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Places on a world map joined by arcs as thick as their flow, each with a light running along it: pointing at a place lights its routes and totals them, pointing at an arc shows its value.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFlowMap, type MapPoint, type MapFlow, type GeoInput, type MapProjection } from '@uispace/maps/flow-map'

const props = defineProps<{ geo: GeoInput; points: MapPoint[]; flows: MapFlow[]; object?: string; projection?: MapProjection; label?: string; format?: Intl.NumberFormatOptions }>()

const controller = createFlowMap({
  geo: props.geo,
  points: props.points,
  flows: props.flows,
  object: props.object,
  projection: props.projection,
  label: props.label,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.geo, (value) => controller.setGeo(value))
watch(() => props.points, (value) => controller.setPoints(value))
watch(() => props.flows, (value) => controller.setFlows(value))
watch(() => props.object, (value) => controller.setObject(value))
watch(() => props.projection, (value) => controller.setProjection(value))
watch(() => props.label, (value) => controller.setLabel(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'flow-map', controller: controller, agent: {'actions':{'highlight':'Light one flow by its index; -1 clears it.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="flow-map" data-us="" ref="root" :data-shown="state.shown ? '' : undefined">
    <div data-slot="flow-map-plot" tabindex="0" role="application" aria-roledescription="map" :aria-label="state.summary" :style="{ '--ratio': state.ratio }">
      <svg data-slot="flow-map-svg" aria-hidden="true" :viewBox="state.box">
        <g data-slot="flow-map-land"><path v-for="l in state.land" :key="l.id" :d="l.d"></path></g>
        <g v-for="a in state.arcs" :key="a.id" data-slot="flow-map-arc" :data-index="a.index" :data-lit="a.lit ? '' : undefined" :data-dim="a.dim ? '' : undefined" :style="{ '--w': a.width, '--speed': a.speed, '--delay': a.delay }">
          <path data-slot="flow-map-hit" :d="a.d"></path>
          <path data-slot="flow-map-line" pathLength="100" :d="a.d"></path>
          <path data-slot="flow-map-light" pathLength="100" :d="a.d"></path>
        </g>
        <g v-for="p in state.places" :key="p.id" data-slot="flow-map-place" :data-index="p.index" :data-active="p.active ? '' : undefined" :data-dim="p.dim ? '' : undefined">
          <circle data-slot="flow-map-ring" :cx="p.x" :cy="p.y" :r="p.r"></circle>
          <circle data-slot="flow-map-dot" :cx="p.x" :cy="p.y" :r="p.r"></circle>
          <text data-slot="flow-map-label" :x="p.lx" :y="p.y" :text-anchor="p.anchor">{{ p.label }}</text>
        </g>
      </svg>
      <div v-if="state.tip" data-slot="flow-map-tip" aria-hidden="true" :data-below="state.tip?.below ? '' : undefined" :style="{ '--x': state.tip?.x ?? '0%', '--y': state.tip?.y ?? '0%' }">
        <small>{{ state.tip?.label ?? '' }}</small>
        <b>{{ state.tip?.value ?? '' }}</b>
        <span>{{ state.tip?.note ?? '' }}</span>
      </div>
    </div>
  </figure>
</template>
