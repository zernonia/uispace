<script setup lang="ts">
// Generated from registry/gauge-chart/gauge-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A half dial with coloured zones: the needle springs to the value, overshooting a touch like a real one, and the number counts to match.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createGaugeChart, type GaugeZone } from '@uispace/core/gauge-chart'

const props = defineProps<{ value: number; min?: number; max?: number; label?: string; zones?: GaugeZone[]; format?: Intl.NumberFormatOptions }>()

const controller = createGaugeChart({
  value: props.value,
  min: props.min,
  max: props.max,
  label: props.label,
  zones: props.zones,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.min, (value) => controller.setMin(value))
watch(() => props.max, (value) => controller.setMax(value))
watch(() => props.label, (value) => controller.setLabel(value))
watch(() => props.zones, (value) => controller.setZones(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'gauge-chart', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="gauge-chart" role="meter" data-us="" ref="root" :aria-label="state.label || 'Gauge'" :aria-valuenow="state.valueNow" :aria-valuemin="state.valueMin" :aria-valuemax="state.valueMax" :aria-valuetext="state.valueText" :data-tone="state.tone">
    <svg data-slot="gauge-chart-svg" viewBox="0 0 200 112" aria-hidden="true">
      <path data-slot="gauge-chart-track" d="M20,100 A80,80 0 0 1 180,100"></path>
      <path v-for="z in state.arcs" :key="z.id" data-slot="gauge-chart-zone" d="M6,100 A94,94 0 0 1 194,100" pathLength="100" :data-tone="z.tone" :stroke-dasharray="z.dash" :stroke-dashoffset="z.offset"></path>
      <path data-slot="gauge-chart-fill" d="M20,100 A80,80 0 0 1 180,100" pathLength="100" :stroke-dasharray="state.fill"></path>
      <g data-slot="gauge-chart-needle" :style="{ '--a': state.angle }">
        <line x1="100" y1="100" x2="100" y2="34"></line>
        <circle cx="100" cy="100" r="7"></circle>
      </g>
    </svg>
    <div data-slot="gauge-chart-readout" aria-hidden="true">
      <b>{{ state.text }}</b>
      <small v-if="state.label">{{ state.label }}</small>
    </div>
    <div data-slot="gauge-chart-range" aria-hidden="true"><span>{{ state.min }}</span><span>{{ state.max }}</span></div>
  </figure>
</template>
