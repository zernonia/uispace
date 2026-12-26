<script setup lang="ts">
// Generated from registry/bar-chart/bar-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Bars that grow in one after another on a rounded scale, with the value over the bar you point at.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createBarChart, type ChartDatum } from '@uispace/core/bar-chart'

const props = defineProps<{ data: ChartDatum[]; format?: Intl.NumberFormatOptions }>()

const controller = createBarChart({
  data: props.data,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.data, (value) => controller.setData(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'bar-chart', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="bar-chart" data-us="" ref="root">
    <div data-slot="bar-chart-grid" aria-hidden="true">
      <span v-for="tick in state.ticks" :key="tick.id" data-slot="bar-chart-tick">{{ tick.label }}</span>
    </div>
    <div data-slot="bar-chart-bars" role="list">
      <div v-for="bar in state.bars" :key="bar.id" data-slot="bar-chart-col" role="listitem" tabindex="0" :aria-label="bar.aria" :style="{ '--pct': bar.pct, '--i': bar.index }">
        <span data-slot="bar-chart-bar" aria-hidden="true"><span data-slot="bar-chart-value">{{ bar.value }}</span></span>
        <span data-slot="bar-chart-label" aria-hidden="true">{{ bar.label }}</span>
      </div>
    </div>
  </figure>
</template>
