<script setup lang="ts">
// Generated from registry/radar-chart/radar-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Series as shapes over shared axes: they grow out from the centre, morph to new data, hide from the legend, and the axis under the pointer shows each value.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createRadarChart, type ChartSeries, type ChartRow } from '@uispace/core/radar-chart'

const props = defineProps<{ series: ChartSeries[]; data: ChartRow[]; max?: number; format?: Intl.NumberFormatOptions }>()

const controller = createRadarChart({
  series: props.series,
  data: props.data,
  max: props.max,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.series, (value) => controller.setSeries(value))
watch(() => props.data, (value) => controller.setData(value))
watch(() => props.max, (value) => controller.setMax(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'radar-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="radar-chart" data-us="" ref="root">
    <div data-slot="radar-chart-legend" role="group" aria-label="Series">
      <button v-for="l in state.legend" :key="l.id" type="button" data-slot="radar-chart-legend-item" :aria-pressed="l.on ? 'true' : 'false'" @click="controller.toggle(l.id)" :style="{ '--c': l.color }">
        <span data-slot="radar-chart-swatch" aria-hidden="true"></span>
        {{ l.label }}
      </button>
    </div>
    <div data-slot="radar-chart-plot" tabindex="0" role="application" aria-roledescription="chart" :aria-label="state.summary">
      <svg data-slot="radar-chart-svg" viewBox="0 0 200 200" aria-hidden="true">
        <polygon v-for="r in state.rings" :key="r.id" data-slot="radar-chart-ring" :points="r.points"></polygon>
        <line v-for="s in state.spokes" :key="s.id" data-slot="radar-chart-spoke" x1="100" y1="100" :x2="s.x2" :y2="s.y2"></line>
        <g v-for="sh in state.shapes" :key="sh.id" data-slot="radar-chart-shape" :data-off="sh.on ? undefined : ''" :style="{ '--c': sh.color }">
          <polygon :points="sh.points"></polygon>
          <circle v-for="d in sh.dots" :key="d.id" data-slot="radar-chart-dot" r="3" :cx="d.cx" :cy="d.cy" :data-active="d.active ? '' : undefined"></circle>
        </g>
      </svg>
      <span v-for="a in state.axes" :key="a.id" data-slot="radar-chart-axis" aria-hidden="true" :data-align="a.align" :data-active="a.active ? '' : undefined" :style="{ '--x': a.x, '--y': a.y }">{{ a.label }}</span>
      <div v-if="state.tip" data-slot="radar-chart-tip" aria-hidden="true">
        <small>{{ state.tip?.label ?? '' }}</small>
        <p v-for="r in (state.tip?.rows ?? [])" :key="r.id" data-slot="radar-chart-tip-row" :style="{ '--c': r.color }">
          <i aria-hidden="true"></i>
          <span>{{ r.label }}</span>
          <b>{{ r.value }}</b>
        </p>
      </div>
    </div>
  </figure>
</template>
