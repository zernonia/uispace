<script setup lang="ts">
// Generated from registry/donut-chart/donut-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Segments that sweep in around a ring; point at one, or its legend entry, to lift it and see its share in the middle.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDonutChart, type DonutDatum } from '@uispace/core/donut-chart'

const props = defineProps<{ data: DonutDatum[]; label?: string; format?: Intl.NumberFormatOptions }>()

const controller = createDonutChart({
  data: props.data,
  label: props.label,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.data, (value) => controller.setData(value))
watch(() => props.label, (value) => controller.setLabel(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'donut-chart', controller: controller, agent: {'actions':{'focus':'Lift one segment and show its share: pass its id, or null to clear.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="donut-chart" data-us="" ref="root">
    <div data-slot="donut-chart-ring">
      <svg viewBox="0 0 100 100" role="img" :aria-label="state.summary">
        <circle data-slot="donut-chart-track" cx="50" cy="50" r="40"></circle>
        <circle v-for="seg in state.segments" :key="seg.id" data-slot="donut-chart-segment" role="presentation" cx="50" cy="50" r="40" :stroke-dasharray="seg.dash" :stroke-dashoffset="seg.offset" :data-active="seg.active ? '' : undefined" :data-dim="seg.dim ? '' : undefined" @pointerenter="controller.focus(seg.id)" @pointerleave="controller.focus(null)" :style="{ '--seg-color': seg.color }"></circle>
      </svg>
      <div data-slot="donut-chart-center" aria-hidden="true"><b>{{ state.center }}</b><small>{{ state.caption }}</small></div>
    </div>
    <ul data-slot="donut-chart-legend">
      <li v-for="seg in state.segments" :key="seg.id">
        <button type="button" data-slot="donut-chart-key" :data-dim="seg.dim ? '' : undefined" @pointerenter="controller.focus(seg.id)" @pointerleave="controller.focus(null)" @focus="controller.focus(seg.id)" @blur="controller.focus(null)" :style="{ '--seg-color': seg.color }">
          <i aria-hidden="true"></i>
          <span>{{ seg.label }}</span>
          <small>{{ seg.share }}</small>
        </button>
      </li>
    </ul>
  </figure>
</template>
