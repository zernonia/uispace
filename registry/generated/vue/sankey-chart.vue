<script setup lang="ts">
// Generated from registry/sankey-chart/sankey-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Where an amount comes from and where it goes, as ribbons as wide as their share. Point at a stop and light travels along everything that runs through it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSankeyChart, type SankeyStop, type SankeyFlow } from '@uispace/core/sankey-chart'

const props = defineProps<{ stops: SankeyStop[]; flows: SankeyFlow[]; label?: string; format?: Intl.NumberFormatOptions }>()
const emit = defineEmits<{ pick: [event: { stop: SankeyStop }] }>()

const controller = createSankeyChart({
  stops: props.stops,
  flows: props.flows,
  label: props.label,
  format: props.format,
  onPick: (event) => emit('pick', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.stops, (value) => controller.setStops(value))
watch(() => props.flows, (value) => controller.setFlows(value))
watch(() => props.label, (value) => controller.setLabel(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'sankey-chart', controller: controller, agent: {'actions':{'highlight':'Light a stop and what runs through it: pass its id, or \'\' to clear.','pick':'Choose a stop: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="sankey-chart" role="group" data-us="" ref="root" :aria-label="state.summary" :data-shown="state.shown ? '' : undefined" :data-busy="state.busy ? '' : undefined" @pointerleave="controller.highlight('')">
    <svg data-slot="sankey-chart-flows" viewBox="0 0 1000 460" preserveAspectRatio="none" aria-hidden="true">
      <g v-for="l in state.links" :key="l.id" data-slot="sankey-chart-flow" :data-lit="l.lit ? '' : undefined" :data-dim="l.dim ? '' : undefined" @pointerenter="controller.highlight(l.id)" :style="{ '--c': l.color, '--late': l.late }">
        <path :d="l.d" :stroke-width="l.w"></path>
        <path data-beam="" pathLength="100" :d="l.d" :stroke-width="l.w"></path>
      </g>
    </svg>
    <button v-for="s in state.stops" :key="s.id" type="button" data-slot="sankey-chart-stop" :aria-label="s.aria" :data-end="s.end ? '' : undefined" :data-lit="s.lit ? '' : undefined" :data-dim="s.dim ? '' : undefined" @pointerenter="controller.highlight(s.id)" @focus="controller.highlight(s.id)" @blur="controller.highlight('')" @click="controller.pick(s.id)" :style="{ '--c': s.color, '--x': s.x, '--y': s.y, '--h': s.h }">
      <i aria-hidden="true"></i>
      <span>{{ s.label }}</span>
      <b>{{ s.value }}</b>
    </button>
    <div v-if="state.tip" data-slot="sankey-chart-tip" aria-hidden="true" :style="{ '--x': state.tip?.x, '--y': state.tip?.y, '--c': state.tip?.color }">
      <small>{{ state.tip?.title }}</small>
      <b>{{ state.tip?.value }}</b>
      <small>{{ state.tip?.share }}</small>
    </div>
  </figure>
</template>
