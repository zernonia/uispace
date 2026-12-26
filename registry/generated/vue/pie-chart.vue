<script setup lang="ts">
// Generated from registry/pie-chart/pie-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Slices open like a fan as the chart appears and re-divide smoothly on new data; pointing at a slice or its entry pulls it out and shows its share.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPieChart, type PieDatum } from '@uispace/core/pie-chart'

const props = defineProps<{ data: PieDatum[]; format?: Intl.NumberFormatOptions }>()

const controller = createPieChart({
  data: props.data,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.data, (value) => controller.setData(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'pie-chart', controller: controller, agent: {'actions':{'highlight':'Pull out one slice and show its share by its index; -1 clears it.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="pie-chart" data-us="" ref="root">
    <div data-slot="pie-chart-plot" tabindex="0" role="application" aria-roledescription="chart" :aria-label="state.summary">
      <svg data-slot="pie-chart-svg" viewBox="0 0 200 200" aria-hidden="true">
        <path v-for="s in state.slices" :key="s.id" data-slot="pie-chart-slice" :d="s.path" :data-active="s.active ? '' : undefined" :data-dim="s.dim ? '' : undefined" :style="{ '--c': s.color, '--dx': s.dx, '--dy': s.dy }"></path>
      </svg>
      <div v-if="state.tip" data-slot="pie-chart-tip" aria-hidden="true">
        <small>{{ state.tip?.label ?? '' }}</small>
        <b>{{ state.tip?.share ?? '' }}</b>
        <span>{{ state.tip?.value ?? '' }}</span>
      </div>
    </div>
    <ul data-slot="pie-chart-legend">
      <li v-for="s in state.slices" :key="s.id">
        <button type="button" data-slot="pie-chart-entry" :data-active="s.active ? '' : undefined" @pointerenter="controller.highlight(s.index)" @pointerleave="controller.highlight(-1)" @focus="controller.highlight(s.index)" @blur="controller.highlight(-1)" :style="{ '--c': s.color }">
          <i aria-hidden="true"></i>
          <span>{{ s.label }}</span>
          <b>{{ s.share }}</b>
        </button>
      </li>
    </ul>
  </figure>
</template>
