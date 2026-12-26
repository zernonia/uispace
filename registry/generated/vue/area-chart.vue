<script setup lang="ts">
// Generated from registry/area-chart/area-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Series as soft areas, stacked or overlapping: they grow from the baseline, morph to new data, hide from the legend, and a crosshair glides between points.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createAreaChart, type ChartSeries, type ChartRow } from '@uispace/core/area-chart'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ series: ChartSeries[]; data: ChartRow[]; stacked?: boolean; curve?: 'smooth' | 'linear'; format?: Intl.NumberFormatOptions }>(), { stacked: undefined })

const controller = createAreaChart({
  series: props.series,
  data: props.data,
  stacked: props.stacked,
  curve: props.curve,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.series, (value) => controller.setSeries(value))
watch(() => props.data, (value) => controller.setData(value))
watch(() => props.stacked, (value) => controller.setStacked(value))
watch(() => props.curve, (value) => controller.setCurve(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'area-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="area-chart" data-us="" ref="root">
    <div data-slot="area-chart-legend" role="group" aria-label="Series">
      <button v-for="l in state.legend" :key="l.id" type="button" data-slot="area-chart-legend-item" :aria-pressed="l.on ? 'true' : 'false'" @click="controller.toggle(l.id)" :style="{ '--c': l.color }">
        <span data-slot="area-chart-swatch" aria-hidden="true"></span>
        {{ l.label }}
      </button>
    </div>
    <div data-slot="area-chart-plot" tabindex="0" role="application" aria-roledescription="chart" :aria-label="state.summary">
      <span v-for="tick in state.ticks" :key="tick.id" data-slot="area-chart-tick" aria-hidden="true" :style="{ '--y': tick.y + '%' }">{{ tick.label }}</span>
      <svg data-slot="area-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient v-for="p in state.paths" :key="p.id" x1="0" y1="0" x2="0" y2="1" :id="p.grad" :style="{ '--c': p.color }">
            <stop data-slot="area-chart-stop-top" offset="0"></stop>
            <stop data-slot="area-chart-stop-bottom" offset="1"></stop>
          </linearGradient>
        </defs>
        <g v-for="p in state.paths" :key="p.id" data-slot="area-chart-series" :data-off="p.on ? undefined : ''" :style="{ '--c': p.color }">
          <path data-slot="area-chart-area" :d="p.area" :fill="p.fill"></path>
          <path data-slot="area-chart-line" :d="p.line"></path>
        </g>
      </svg>
      <div v-if="state.tip" data-slot="area-chart-cursor" aria-hidden="true" :data-side="state.tip?.side ?? 'right'" :style="{ '--x': (state.tip?.x ?? 0) + '%' }">
        <span v-for="r in (state.tip?.rows ?? [])" :key="r.id" data-slot="area-chart-dot" :style="{ '--y': r.y + '%', '--c': r.color }"></span>
        <div data-slot="area-chart-tip">
          <small>{{ state.tip?.label ?? '' }}</small>
          <p v-for="r in (state.tip?.rows ?? [])" :key="r.id" data-slot="area-chart-tip-row" :style="{ '--c': r.color }">
            <i aria-hidden="true"></i>
            <span>{{ r.label }}</span>
            <b>{{ r.value }}</b>
          </p>
        </div>
      </div>
    </div>
    <div data-slot="area-chart-labels" aria-hidden="true">
      <span v-for="l in state.labels" :key="l.id" data-slot="area-chart-label" :data-edge="l.edge" :data-minor="l.minor ? '' : undefined" :style="{ '--x': l.x + '%' }">{{ l.label }}</span>
    </div>
  </figure>
</template>
