<script setup lang="ts">
// Generated from registry/pyramid-chart/pyramid-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Two sides compared row by row on one scale, like a population pyramid: bars grow out from a centre column of labels, the row under the pointer lights with both values and the gap, and a side heading toggles it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPyramidChart, type PyramidRow } from '@uispace/core/pyramid-chart'

const props = defineProps<{ data: PyramidRow[]; left?: string; right?: string; format?: Intl.NumberFormatOptions }>()

const controller = createPyramidChart({
  data: props.data,
  left: props.left,
  right: props.right,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.data, (value) => controller.setData(value))
watch(() => props.left, (value) => controller.setLeft(value))
watch(() => props.right, (value) => controller.setRight(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'pyramid-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one side: pass \'left\' or \'right\'. One always stays.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="pyramid-chart" data-us="" ref="root">
    <div data-slot="pyramid-chart-sides" role="group" aria-label="Sides">
      <button v-for="s in state.sides" :key="s.id" type="button" data-slot="pyramid-chart-side" :data-side="s.id" :aria-pressed="s.on ? 'true' : 'false'" @click="controller.toggle(s.id)" :style="{ '--c': s.color }">
        <i aria-hidden="true"></i>
        <span>{{ s.label }}</span>
        <b>{{ s.total }}</b>
      </button>
    </div>
    <div data-slot="pyramid-chart-plot" tabindex="0" role="application" aria-roledescription="chart" :aria-label="state.summary">
      <div v-for="r in state.rows" :key="r.id" data-slot="pyramid-chart-row" :data-active="r.active ? '' : undefined" :data-dim="r.dim ? '' : undefined" :style="{ '--i': r.index }">
        <div data-slot="pyramid-chart-half" data-side="left">
          <span data-slot="pyramid-chart-bar" :style="{ '--w': r.left }"><b>{{ r.leftValue }}</b></span>
        </div>
        <span data-slot="pyramid-chart-label">{{ r.label }}</span>
        <div data-slot="pyramid-chart-half" data-side="right">
          <span data-slot="pyramid-chart-bar" :style="{ '--w': r.right }"><b>{{ r.rightValue }}</b></span>
        </div>
      </div>
      <div v-if="state.tip" data-slot="pyramid-chart-tip" aria-hidden="true" :style="{ '--y': (state.tip?.y ?? 0) + '%' }">
        <small>{{ state.tip?.label ?? '' }}</small>
        <p v-for="t in (state.tip?.rows ?? [])" :key="t.id" data-slot="pyramid-chart-tip-row" :style="{ '--c': t.color }"><i></i><span>{{ t.label }}</span><b>{{ t.value }}</b></p>
        <em>{{ state.tip?.diff ?? '' }}</em>
      </div>
    </div>
    <div data-slot="pyramid-chart-axis" aria-hidden="true">
      <div data-side="left">
        <span v-for="t in state.ticks" :key="t.id" :style="{ '--at': t.at }">{{ t.label }}</span>
      </div>
      <div data-side="right">
        <span v-for="t in state.ticks" :key="t.id" :style="{ '--at': t.at }">{{ t.label }}</span>
      </div>
    </div>
  </figure>
</template>
