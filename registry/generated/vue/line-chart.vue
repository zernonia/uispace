<script setup lang="ts">
// Generated from registry/line-chart/line-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A line that draws itself in over a soft area, with a crosshair and value that follow the pointer or the arrow keys.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createLineChart, type ChartDatum } from '@uispace/core/line-chart'

const props = defineProps<{ data: ChartDatum[]; format?: Intl.NumberFormatOptions }>()

const controller = createLineChart({
  data: props.data,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.data, (value) => controller.setData(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'line-chart', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="line-chart" data-us="" ref="root">
    <div data-slot="line-chart-plot" tabindex="0" role="application" aria-roledescription="chart" :aria-label="state.summary">
      <span v-for="tick in state.ticks" :key="tick.id" data-slot="line-chart-tick" aria-hidden="true" :style="{ '--y': tick.y + '%' }">{{ tick.label }}</span>
      <svg data-slot="line-chart-svg" viewBox="0 0 600 240" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient x1="0" y1="0" x2="0" y2="1" :id="state.grad">
            <stop data-slot="line-chart-stop-top" offset="0"></stop>
            <stop data-slot="line-chart-stop-bottom" offset="1"></stop>
          </linearGradient>
        </defs>
        <path data-slot="line-chart-area" :d="state.area" :fill="state.fill"></path>
        <path data-slot="line-chart-line" :d="state.line"></path>
      </svg>
      <div v-if="state.tip" data-slot="line-chart-cursor" aria-hidden="true" :style="{ '--x': (state.tip?.x ?? 0) + '%', '--y': (state.tip?.y ?? 0) + '%' }">
        <span data-slot="line-chart-dot"></span>
        <span data-slot="line-chart-tip">
          <small>{{ state.tip?.label ?? '' }}</small>
          <b>{{ state.tip?.value ?? '' }}</b>
        </span>
      </div>
    </div>
    <div data-slot="line-chart-labels" aria-hidden="true">
      <span v-for="l in state.labels" :key="l.id" data-slot="line-chart-label" :style="{ '--x': l.x + '%' }">{{ l.label }}</span>
    </div>
  </figure>
</template>
