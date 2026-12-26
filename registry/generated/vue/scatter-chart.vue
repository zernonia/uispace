<script setup lang="ts">
// Generated from registry/scatter-chart/scatter-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Points on two value axes, sized by a third: they pop in one by one, glide to new positions, fade when their series is hidden, and the nearest one shows its values.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createScatterChart, type ChartSeries, type ScatterPoint } from '@uispace/core/scatter-chart'

const props = defineProps<{ series: ChartSeries[]; points: ScatterPoint[]; xLabel?: string; yLabel?: string; format?: Intl.NumberFormatOptions }>()

const controller = createScatterChart({
  series: props.series,
  points: props.points,
  xLabel: props.xLabel,
  yLabel: props.yLabel,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.series, (value) => controller.setSeries(value))
watch(() => props.points, (value) => controller.setPoints(value))
watch(() => props.xLabel, (value) => controller.setXLabel(value))
watch(() => props.yLabel, (value) => controller.setYLabel(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'scatter-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="scatter-chart" data-us="" ref="root">
    <div data-slot="scatter-chart-legend" role="group" aria-label="Series">
      <button v-for="l in state.legend" :key="l.id" type="button" data-slot="scatter-chart-legend-item" :aria-pressed="l.on ? 'true' : 'false'" @click="controller.toggle(l.id)" :style="{ '--c': l.color }">
        <span data-slot="scatter-chart-swatch" aria-hidden="true"></span>
        {{ l.label }}
      </button>
    </div>
    <div data-slot="scatter-chart-frame">
      <span v-if="state.yLabel" data-slot="scatter-chart-y-label" aria-hidden="true">{{ state.yLabel }}</span>
      <div data-slot="scatter-chart-plot" tabindex="0" role="application" aria-roledescription="chart" :aria-label="state.summary">
        <span v-for="t in state.yTicks" :key="t.id" data-slot="scatter-chart-y-tick" aria-hidden="true" :style="{ '--at': t.at + '%' }">{{ t.label }}</span>
        <span v-for="t in state.xTicks" :key="t.id" data-slot="scatter-chart-x-tick" aria-hidden="true" :style="{ '--at': t.at + '%' }">{{ t.label }}</span>
        <span v-for="d in state.dots" :key="d.id" data-slot="scatter-chart-dot" aria-hidden="true" :data-on="d.on ? '' : undefined" :data-active="d.active ? '' : undefined" :style="{ '--x': d.x, '--y': d.y, '--s': d.s, '--c': d.color, '--i': d.index }"></span>
        <div v-if="state.tip" data-slot="scatter-chart-tip" aria-hidden="true" :data-side="state.tip?.side ?? 'right'" :style="{ '--x': state.tip?.x ?? '0%', '--y': state.tip?.y ?? '0%' }">
          <b>{{ state.tip?.label ?? '' }}</b>
          <span>{{ state.tip?.xText ?? '' }}</span>
          <span>{{ state.tip?.yText ?? '' }}</span>
        </div>
      </div>
    </div>
    <p v-if="state.xLabel" data-slot="scatter-chart-x-label" aria-hidden="true">{{ state.xLabel }}</p>
  </figure>
</template>
