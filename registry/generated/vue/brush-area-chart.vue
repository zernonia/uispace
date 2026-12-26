<script setup lang="ts">
// Generated from registry/brush-area-chart/brush-area-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A long series with a brush: an overview underneath holds a window you drag, resize or draw to choose the range above, the y axis rescales to what is in view, and bands shade a forecast’s bounds.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createBrushAreaChart, type BrushSeries, type ChartRow } from '@uispace/core/brush-area-chart'

const props = defineProps<{ series: BrushSeries[]; data: ChartRow[]; range?: [number, number]; format?: Intl.NumberFormatOptions }>()
const emit = defineEmits<{ rangeChange: [event: { start: number; end: number; from: string; to: string }] }>()

const controller = createBrushAreaChart({
  series: props.series,
  data: props.data,
  range: props.range,
  format: props.format,
  onRangeChange: (event) => emit('rangeChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.series, (value) => controller.setSeries(value))
watch(() => props.data, (value) => controller.setData(value))
watch(() => props.range, (value) => controller.setRange(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'brush-area-chart', controller: controller, agent: {'actions':{'zoom':'Show only rows from a start index to an end index.','reset':'Show the whole series again.','toggle':'Hide or show one series: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="brush-area-chart" data-us="" ref="root" :data-dragging="state.dragging || undefined">
    <div data-slot="brush-area-chart-legend" role="group" aria-label="Series">
      <button v-for="l in state.legend" :key="l.id" type="button" data-slot="brush-area-chart-legend-item" :aria-pressed="l.on ? 'true' : 'false'" @click="controller.toggle(l.id)" :style="{ '--c': l.color }">
        <span data-slot="brush-area-chart-swatch" aria-hidden="true"></span>
        {{ l.label }}
      </button>
    </div>
    <div data-slot="brush-area-chart-plot" tabindex="0" role="application" aria-roledescription="chart" :aria-label="state.summary">
      <span v-for="tick in state.ticks" :key="tick.id" data-slot="brush-area-chart-tick" aria-hidden="true" :style="{ '--y': tick.y + '%' }">{{ tick.label }}</span>
      <svg data-slot="brush-area-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient v-for="p in state.paths" :key="p.id" x1="0" y1="0" x2="0" y2="1" :id="p.grad" :style="{ '--c': p.color }">
            <stop data-slot="brush-area-chart-stop-top" offset="0"></stop>
            <stop data-slot="brush-area-chart-stop-bottom" offset="1"></stop>
          </linearGradient>
        </defs>
        <g v-for="p in state.paths" :key="p.id" data-slot="brush-area-chart-series" :data-off="p.on ? undefined : ''" :data-dashed="p.dashed ? '' : undefined" :style="{ '--c': p.color }">
          <path v-if="p.band" data-slot="brush-area-chart-band" :d="p.band"></path>
          <path v-if="p.area" data-slot="brush-area-chart-area" :d="p.area" :fill="p.fill"></path>
          <path data-slot="brush-area-chart-line" :d="p.line"></path>
        </g>
      </svg>
      <div v-if="state.tip" data-slot="brush-area-chart-cursor" aria-hidden="true" :data-side="state.tip?.side ?? 'right'" :style="{ '--x': (state.tip?.x ?? 0) + '%' }">
        <span v-for="r in (state.tip?.rows ?? [])" :key="r.id" data-slot="brush-area-chart-dot" :style="{ '--y': r.y, '--c': r.color }"></span>
        <div data-slot="brush-area-chart-tip">
          <small>{{ state.tip?.label ?? '' }}</small>
          <p v-for="r in (state.tip?.rows ?? [])" :key="r.id" data-slot="brush-area-chart-tip-row" :style="{ '--c': r.color }">
            <i aria-hidden="true"></i>
            <span>{{ r.label }}</span>
            <b>{{ r.value }}</b>
            <em v-if="r.range">{{ r.range }}</em>
          </p>
        </div>
      </div>
    </div>
    <div data-slot="brush-area-chart-labels" aria-hidden="true">
      <span v-for="l in state.labels" :key="l.id" data-slot="brush-area-chart-label" :style="{ '--x': l.x + '%' }">{{ l.label }}</span>
    </div>
    <div data-slot="brush-area-chart-navigator" role="group" aria-label="Range in view" :style="{ '--left': state.window.left, '--width': state.window.width }">
      <svg data-slot="brush-area-chart-mini" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path v-for="m in state.mini" :key="m.id" data-slot="brush-area-chart-mini-line" :d="m.line" :data-off="m.on ? undefined : ''" :style="{ '--c': m.color }"></path>
      </svg>
      <div data-slot="brush-area-chart-window" tabindex="0" role="slider" aria-label="Pan the range" aria-valuemin="0" :aria-valuenow="state.window.start" :aria-valuemax="state.window.max" :aria-valuetext="state.window.from + ' to ' + state.window.to" :data-full="state.window.full ? '' : undefined"></div>
      <span data-slot="brush-area-chart-handle" data-edge="start" tabindex="0" role="slider" aria-label="Start of the range" aria-valuemin="0" :aria-valuenow="state.window.start" :aria-valuemax="state.window.max" :aria-valuetext="state.window.from"></span>
      <span data-slot="brush-area-chart-handle" data-edge="end" tabindex="0" role="slider" aria-label="End of the range" aria-valuemin="0" :aria-valuenow="state.window.end" :aria-valuemax="state.window.max" :aria-valuetext="state.window.to"></span>
    </div>
    <p data-slot="brush-area-chart-range" aria-live="polite">
      <span>{{ state.window.from + ' – ' + state.window.to }}</span>
      <button v-if="!state.window.full" type="button" data-slot="brush-area-chart-reset" @click="controller.reset()">{{ 'Show all' }}</button>
    </p>
  </figure>
</template>
