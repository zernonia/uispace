<script setup lang="ts">
// Generated from registry/heatmap-chart/heatmap-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Days as a grid of weeks shaded by value, like a contribution graph: columns ripple in, and the day under the pointer or the arrow keys shows its date and value.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createHeatmapChart, type HeatDatum } from '@uispace/core/heatmap-chart'

const props = defineProps<{ data: HeatDatum[]; unit?: string; levels?: number; format?: Intl.NumberFormatOptions }>()

const controller = createHeatmapChart({
  data: props.data,
  unit: props.unit,
  levels: props.levels,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.data, (value) => controller.setData(value))
watch(() => props.unit, (value) => controller.setUnit(value))
watch(() => props.levels, (value) => controller.setLevels(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'heatmap-chart', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="heatmap-chart" data-us="" ref="root" :data-shown="state.shown ? '' : undefined" :style="{ '--weeks': state.weeks }">
    <div data-slot="heatmap-chart-scroll">
      <div data-slot="heatmap-chart-months" aria-hidden="true">
        <span v-for="m in state.months" :key="m.id" :style="{ '--col': m.col }">{{ m.label }}</span>
      </div>
      <div data-slot="heatmap-chart-body">
        <div data-slot="heatmap-chart-days" aria-hidden="true">
          <span></span>
          <span>Mon</span>
          <span></span>
          <span>Wed</span>
          <span></span>
          <span>Fri</span>
          <span></span>
        </div>
        <div data-slot="heatmap-chart-plot" tabindex="0" role="application" aria-roledescription="chart" :aria-label="state.summary">
          <span v-for="c in state.cells" :key="c.id" data-slot="heatmap-chart-cell" aria-hidden="true" :data-level="c.level" :data-active="c.active ? '' : undefined" :style="{ '--col': c.col, '--row': c.row, '--p': c.p, '--delay': c.delay }"></span>
          <div v-if="state.tip" data-slot="heatmap-chart-tip" aria-hidden="true" :data-side="state.tip?.side ?? 'right'" :style="{ '--col': state.tip?.col ?? 1, '--row': state.tip?.row ?? 1 }">
            <b>{{ state.tip?.text ?? '' }}</b>
            <small>{{ state.tip?.date ?? '' }}</small>
          </div>
        </div>
      </div>
    </div>
    <figcaption data-slot="heatmap-chart-footer">
      <span>{{ state.total }}</span>
      <span data-slot="heatmap-chart-key" aria-hidden="true">
        Less
        <i v-for="k in state.scale" :key="k.id" :style="{ '--p': k.p }"></i>
        More
      </span>
    </figcaption>
  </figure>
</template>
