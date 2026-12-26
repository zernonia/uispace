<script setup lang="ts">
// Generated from registry/box-plot-chart/box-plot-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// The spread of each group: quartile boxes open out from the median, whiskers reach the furthest points within range, outliers sit as dots, and the group under the pointer lists its five numbers.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createBoxPlotChart, type BoxGroup } from '@uispace/core/box-plot-chart'

const props = defineProps<{ data: BoxGroup[]; label?: string; format?: Intl.NumberFormatOptions }>()

const controller = createBoxPlotChart({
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
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'box-plot-chart', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="box-plot-chart" data-us="" ref="root">
    <div data-slot="box-plot-chart-plot" tabindex="0" role="application" aria-roledescription="chart" :aria-label="state.summary">
      <span v-for="tick in state.ticks" :key="tick.id" data-slot="box-plot-chart-tick" aria-hidden="true" :style="{ '--y': tick.y + '%' }">{{ tick.label }}</span>
      <div data-slot="box-plot-chart-groups" aria-hidden="true">
        <div v-for="b in state.boxes" :key="b.id" data-slot="box-plot-chart-group" :data-active="b.active ? '' : undefined" :data-dim="b.dim ? '' : undefined" :style="{ '--c': b.color, '--i': b.index, '--max': b.max, '--q3': b.q3, '--median': b.median, '--q1': b.q1, '--min': b.min }">
          <span data-slot="box-plot-chart-whisker"></span>
          <span data-slot="box-plot-chart-box"></span>
          <span data-slot="box-plot-chart-median"></span>
          <span v-for="o in b.outliers" :key="o.id" data-slot="box-plot-chart-outlier" :style="{ '--y': o.y }"></span>
          <span data-slot="box-plot-chart-label">{{ b.label }}</span>
        </div>
      </div>
      <div v-if="state.tip" data-slot="box-plot-chart-tip" aria-hidden="true" :data-side="state.tip?.side ?? 'right'" :style="{ '--x': (state.tip?.x ?? 0) + '%' }">
        <small>{{ state.tip?.label ?? '' }}</small>
        <p v-for="r in (state.tip?.rows ?? [])" :key="r.id" data-slot="box-plot-chart-tip-row"><span>{{ r.label }}</span><b>{{ r.value }}</b></p>
        <em v-if="state.tip?.extra">{{ state.tip?.extra ?? '' }}</em>
      </div>
    </div>
    <figcaption v-if="state.label" data-slot="box-plot-chart-caption">{{ state.label }}</figcaption>
  </figure>
</template>
