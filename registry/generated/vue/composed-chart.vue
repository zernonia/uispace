<script setup lang="ts">
// Generated from registry/composed-chart/composed-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Bars, lines and areas on one axis: everything grows from the baseline and morphs to new data, hiding a series re-flows the rest, and the column under the pointer lists every value.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createComposedChart, type ComposedSeries, type ChartRow } from '@uispace/core/composed-chart'

const props = defineProps<{ series: ComposedSeries[]; data: ChartRow[]; curve?: 'smooth' | 'linear'; format?: Intl.NumberFormatOptions }>()

const controller = createComposedChart({
  series: props.series,
  data: props.data,
  curve: props.curve,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.series, (value) => controller.setSeries(value))
watch(() => props.data, (value) => controller.setData(value))
watch(() => props.curve, (value) => controller.setCurve(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'composed-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="composed-chart" data-us="" ref="root">
    <div data-slot="composed-chart-legend" role="group" aria-label="Series">
      <button v-for="l in state.legend" :key="l.id" type="button" data-slot="composed-chart-legend-item" :data-kind="l.kind" :aria-pressed="l.on ? 'true' : 'false'" @click="controller.toggle(l.id)" :style="{ '--c': l.color }">
        <span data-slot="composed-chart-swatch" aria-hidden="true"></span>
        {{ l.label }}
      </button>
    </div>
    <div data-slot="composed-chart-plot" tabindex="0" role="application" aria-roledescription="chart" :aria-label="state.summary" :style="{ '--bars': state.barCount }">
      <span v-for="tick in state.ticks" :key="tick.id" data-slot="composed-chart-tick" aria-hidden="true" :style="{ '--y': tick.y + '%' }">{{ tick.label }}</span>
      <div data-slot="composed-chart-groups" aria-hidden="true">
        <div v-for="g in state.groups" :key="g.id" data-slot="composed-chart-group" :data-active="g.active ? '' : undefined">
          <div data-slot="composed-chart-bars">
            <span v-for="b in g.bars" :key="b.id" data-slot="composed-chart-bar" :data-off="b.on ? undefined : ''" :style="{ '--c': b.color, '--top': b.top, '--h': b.h, '--j': b.index }"></span>
          </div>
          <span data-slot="composed-chart-label" :data-edge="g.edge">{{ g.label }}</span>
        </div>
      </div>
      <svg data-slot="composed-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient v-for="p in state.lines" :key="p.id" x1="0" y1="0" x2="0" y2="1" :id="p.grad" :style="{ '--c': p.color }">
            <stop data-slot="composed-chart-stop-top" offset="0"></stop>
            <stop data-slot="composed-chart-stop-bottom" offset="1"></stop>
          </linearGradient>
        </defs>
        <g v-for="p in state.lines" :key="p.id" data-slot="composed-chart-series" :data-off="p.on ? undefined : ''" :data-dashed="p.dashed ? '' : undefined" :style="{ '--c': p.color }">
          <path v-if="p.area" data-slot="composed-chart-area" :d="p.area" :fill="p.fill"></path>
          <path data-slot="composed-chart-line" :d="p.line"></path>
        </g>
      </svg>
      <div data-slot="composed-chart-dots" aria-hidden="true">
        <div v-for="p in state.lines" :key="p.id" data-slot="composed-chart-dot-row" :data-off="p.on ? undefined : ''" :style="{ '--c': p.color }">
          <span v-for="d in p.dots" :key="d.id" data-slot="composed-chart-dot" :data-active="d.active ? '' : undefined" :style="{ '--x': d.x, '--y': d.y }"></span>
        </div>
      </div>
      <div v-if="state.tip" data-slot="composed-chart-tip" aria-hidden="true" :data-side="state.tip?.side ?? 'right'" :style="{ '--x': (state.tip?.x ?? 0) + '%' }">
        <small>{{ state.tip?.label ?? '' }}</small>
        <p v-for="r in (state.tip?.rows ?? [])" :key="r.id" data-slot="composed-chart-tip-row" :style="{ '--c': r.color }">
          <i aria-hidden="true"></i>
          <span>{{ r.label }}</span>
          <b>{{ r.value }}</b>
        </p>
      </div>
    </div>
  </figure>
</template>
