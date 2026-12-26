<script setup lang="ts">
// Generated from registry/dashboard-kpis/dashboard-kpis.spec.mjs: edit the spec, then run `pnpm generate`.
// A row of metric cards for a dashboard: numbers count up as it appears, each with its change and a sparkline of the trend.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDashboardKpis, type Kpi } from '@uispace/core/blocks/dashboard-kpis'
import Sparkline from './sparkline.vue'

const props = defineProps<{ heading?: string; items: Kpi[] }>()

const controller = createDashboardKpis({
  heading: props.heading,
  items: props.items,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dashboard-kpis', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="dashboard-kpis" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <h2 v-if="state.heading" data-slot="dashboard-heading">{{ state.heading }}</h2>
    <ul data-slot="dashboard-kpis-list">
      <li v-for="k in state.items" :key="k.id" data-slot="dashboard-kpis-card" :style="{ '--i': k.index }">
        <p data-slot="dashboard-kpis-label">{{ k.label }}</p>
        <p data-slot="dashboard-kpis-value">
          <span data-slot="sr-only">{{ k.final }}</span>
          <span aria-hidden="true">{{ k.text }}</span>
        </p>
        <div data-slot="dashboard-kpis-foot">
          <p data-slot="dashboard-delta" :data-up="k.good ? '' : undefined">
            <span aria-hidden="true">{{ k.delta }}</span>
            <span data-slot="sr-only">{{ k.deltaLabel }}</span>
          </p>
          <Sparkline :data="k.trend" :label="k.label" :tone="k.tone" />
        </div>
        <p v-if="k.hint" data-slot="dashboard-kpis-hint">{{ k.hint }}</p>
      </li>
    </ul>
  </section>
</template>
