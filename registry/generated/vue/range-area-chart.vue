<script setup lang="ts">
// Generated from registry/range-area-chart/range-area-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A band from low to high with a line through the typical value: the band opens out from its middle, morphs to new data, and the point under the pointer shows its range.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createRangeAreaChart, type RangePoint } from '@uispace/core/range-area-chart'

const props = defineProps<{ data: RangePoint[]; label?: string; curve?: 'smooth' | 'linear'; format?: Intl.NumberFormatOptions }>()

const controller = createRangeAreaChart({
  data: props.data,
  label: props.label,
  curve: props.curve,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.data, (value) => controller.setData(value))
watch(() => props.label, (value) => controller.setLabel(value))
watch(() => props.curve, (value) => controller.setCurve(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'range-area-chart', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="range-area-chart" data-us="" ref="root">
    <div data-slot="range-area-chart-plot" tabindex="0" role="application" aria-roledescription="chart" :aria-label="state.summary">
      <span v-for="tick in state.ticks" :key="tick.id" data-slot="range-area-chart-tick" aria-hidden="true" :style="{ '--y': tick.y + '%' }">{{ tick.label }}</span>
      <svg data-slot="range-area-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path data-slot="range-area-chart-band" :d="state.band"></path>
        <path data-slot="range-area-chart-edge" :d="state.upper"></path>
        <path data-slot="range-area-chart-edge" :d="state.lower"></path>
        <path v-if="state.line" data-slot="range-area-chart-line" :d="state.line"></path>
      </svg>
      <div v-if="state.tip" data-slot="range-area-chart-cursor" aria-hidden="true" :data-side="state.tip?.side ?? 'right'" :style="{ '--x': (state.tip?.x ?? 0) + '%' }">
        <span data-slot="range-area-chart-span" :style="{ '--hi': state.tip?.hi ?? '0%', '--lo': state.tip?.lo ?? '0%' }"></span>
        <span v-if="state.tip?.mid" data-slot="range-area-chart-dot" :style="{ '--y': state.tip?.mid ?? '0%' }"></span>
        <div data-slot="range-area-chart-tip">
          <small>{{ state.tip?.label ?? '' }}</small>
          <b>{{ state.tip?.range ?? '' }}</b>
          <span v-if="state.tip?.value">
            {{ (state.tip?.name ?? '') + ' ' + (state.tip?.value ?? '') }}
          </span>
        </div>
      </div>
    </div>
    <div data-slot="range-area-chart-labels" aria-hidden="true">
      <span v-for="l in state.labels" :key="l.id" data-slot="range-area-chart-label" :data-edge="l.edge" :data-minor="l.minor ? '' : undefined" :style="{ '--x': l.x + '%' }">{{ l.label }}</span>
    </div>
  </figure>
</template>
