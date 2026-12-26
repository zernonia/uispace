<script setup lang="ts">
// Generated from registry/radial-bar-chart/radial-bar-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Each value an arc on its own ring: the arcs sweep round as the chart appears and ease to new values; pointing at an entry lifts its ring and shows it in the middle.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createRadialBarChart, type RadialDatum } from '@uispace/core/radial-bar-chart'

const props = defineProps<{ data: RadialDatum[]; max?: number; label?: string; format?: Intl.NumberFormatOptions }>()

const controller = createRadialBarChart({
  data: props.data,
  max: props.max,
  label: props.label,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.data, (value) => controller.setData(value))
watch(() => props.max, (value) => controller.setMax(value))
watch(() => props.label, (value) => controller.setLabel(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'radial-bar-chart', controller: controller, agent: {'actions':{'highlight':'Lift one ring and show its value: pass its label, or null to clear.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="radial-bar-chart" data-us="" ref="root">
    <div data-slot="radial-bar-chart-plot" role="img" :aria-label="state.summary">
      <svg data-slot="radial-bar-chart-svg" viewBox="0 0 200 200" aria-hidden="true">
        <g v-for="r in state.rings" :key="r.id" data-slot="radial-bar-chart-ring" :data-active="r.active ? '' : undefined" :data-dim="r.dim ? '' : undefined" :style="{ '--c': r.color }">
          <circle data-slot="radial-bar-chart-track" cx="100" cy="100" :r="r.r" :stroke-width="r.width" :stroke-dasharray="r.track"></circle>
          <circle data-slot="radial-bar-chart-arc" cx="100" cy="100" :r="r.r" :stroke-width="r.width" :stroke-dasharray="r.dash"></circle>
        </g>
      </svg>
      <div data-slot="radial-bar-chart-center" aria-hidden="true"><b>{{ state.center }}</b><small>{{ state.caption }}</small></div>
    </div>
    <ul data-slot="radial-bar-chart-legend">
      <li v-for="r in state.rings" :key="r.id">
        <button type="button" data-slot="radial-bar-chart-entry" :data-active="r.active ? '' : undefined" @pointerenter="controller.highlight(r.id)" @pointerleave="controller.highlight(null)" @focus="controller.highlight(r.id)" @blur="controller.highlight(null)" :style="{ '--c': r.color }">
          <i aria-hidden="true"></i>
          <span>{{ r.label }}</span>
          <b>{{ r.value }}</b>
          <small>{{ r.share }}</small>
        </button>
      </li>
    </ul>
  </figure>
</template>
