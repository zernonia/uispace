<script setup lang="ts">
// Generated from registry/funnel-chart/funnel-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Stages as bars as wide as their share of the first, growing out from the centre one after another, with the conversion between each pair.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFunnelChart, type ChartDatum } from '@uispace/core/funnel-chart'

const props = defineProps<{ data: ChartDatum[]; format?: Intl.NumberFormatOptions }>()

const controller = createFunnelChart({
  data: props.data,
  format: props.format,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.data, (value) => controller.setData(value))
watch(() => props.format, (value) => controller.setFormat(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'funnel-chart', controller: controller, agent: {'actions':{'highlight':'Light one stage by its index; -1 clears it.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="funnel-chart" data-us="" ref="root">
    <ol data-slot="funnel-chart-stages">
      <li v-for="st in state.stages" :key="st.id" data-slot="funnel-chart-stage" :style="{ '--i': st.index, '--w': st.width }">
        <p v-if="st.step" data-slot="funnel-chart-step"><b>{{ st.step }}</b> continue · {{ st.drop }}</p>
        <div data-slot="funnel-chart-row">
          <span data-slot="funnel-chart-label">{{ st.label }}</span>
          <span data-slot="funnel-chart-track" aria-hidden="true"><span data-slot="funnel-chart-bar"></span></span>
          <span data-slot="funnel-chart-value"><b>{{ st.value }}</b><small>{{ st.of }}</small></span>
        </div>
      </li>
    </ol>
    <figcaption v-if="state.overall" data-slot="funnel-chart-overall">{{ state.overall + ' of the first stage reach the last' }}</figcaption>
  </figure>
</template>
