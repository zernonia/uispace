<script setup lang="ts">
// Generated from registry/waterfall-chart/waterfall-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// How a starting figure becomes the final one: each change floats from the running total, rising or falling in turn, connectors carry the level across, and totals stand on the baseline.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createWaterfallChart, type WaterfallStep } from '@uispace/core/waterfall-chart'

const props = defineProps<{ data: WaterfallStep[]; format?: Intl.NumberFormatOptions }>()

const controller = createWaterfallChart({
  data: props.data,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.data, (value) => controller.setData(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'waterfall-chart', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="waterfall-chart" data-us="" ref="root">
    <div data-slot="waterfall-chart-key" aria-hidden="true">
      <span data-kind="up">{{ 'Increase' }}</span>
      <span data-kind="down">{{ 'Decrease' }}</span>
      <span data-kind="total">{{ 'Total' }}</span>
    </div>
    <div data-slot="waterfall-chart-plot" tabindex="0" role="application" aria-roledescription="chart" :aria-label="state.summary" :data-shown="state.shown ? '' : undefined" :style="{ '--zero': state.zero }">
      <span v-for="tick in state.ticks" :key="tick.id" data-slot="waterfall-chart-tick" aria-hidden="true" :style="{ '--y': tick.y + '%' }">{{ tick.label }}</span>
      <div data-slot="waterfall-chart-steps" aria-hidden="true">
        <div v-for="s in state.steps" :key="s.id" data-slot="waterfall-chart-step" :data-kind="s.kind" :data-active="s.active ? '' : undefined" :data-dim="s.dim ? '' : undefined" :style="{ '--i': s.index }">
          <span data-slot="waterfall-chart-bar" :style="{ '--top': s.top, '--h': s.h }"><b>{{ s.value }}</b></span>
          <i v-if="s.link" data-slot="waterfall-chart-link" :style="{ '--y': s.link }"></i>
          <span data-slot="waterfall-chart-label">{{ s.label }}</span>
        </div>
      </div>
      <div v-if="state.tip" data-slot="waterfall-chart-tip" aria-hidden="true" :data-side="state.tip?.side ?? 'right'" :data-kind="state.tip?.kind ?? ''" :style="{ '--x': (state.tip?.x ?? 0) + '%' }">
        <small>{{ state.tip?.label ?? '' }}</small>
        <b>{{ state.tip?.change ?? '' }}</b>
        <span>{{ 'Running total ' + (state.tip?.total ?? '') }}</span>
      </div>
    </div>
  </figure>
</template>
