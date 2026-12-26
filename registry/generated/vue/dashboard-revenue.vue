<script setup lang="ts">
// Generated from registry/dashboard-revenue/dashboard-revenue.spec.mjs: edit the spec, then run `pnpm generate`.
// A revenue panel: switch the range and the total counts to its new value while the stacked area chart and the breakdown pie morph with it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDashboardRevenue, type RevenueRange, type ChartSeries } from '@uispace/core/blocks/dashboard-revenue'
import AreaChart from './area-chart.vue'
import PieChart from './pie-chart.vue'

const props = defineProps<{ heading: string; series: ChartSeries[]; ranges: RevenueRange[]; range?: string; currency?: string }>()
const emit = defineEmits<{ rangeChange: [event: { id: string }] }>()

const controller = createDashboardRevenue({
  heading: props.heading,
  series: props.series,
  ranges: props.ranges,
  range: props.range,
  currency: props.currency,
  onRangeChange: (event) => emit('rangeChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.series, (value) => controller.setSeries(value))
watch(() => props.ranges, (value) => controller.setRanges(value))
watch(() => props.range, (value) => controller.setRange(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dashboard-revenue', controller: controller, agent: {'actions':{'select':'Switch the time range: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="dashboard-revenue" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="dashboard-revenue-layout">
      <div data-slot="dashboard-card" data-wide="">
        <header data-slot="dashboard-card-head">
          <div>
            <h2 data-slot="dashboard-heading">{{ state.heading }}</h2>
            <p data-slot="dashboard-total">
              <span data-slot="sr-only">{{ state.final }}</span>
              <b aria-hidden="true">{{ state.total }}</b>
              <span data-slot="dashboard-delta" :data-up="state.up ? '' : undefined">
                <span aria-hidden="true">{{ state.delta }}</span>
                <span data-slot="sr-only">{{ state.deltaLabel }}</span>
              </span>
            </p>
          </div>
          <div data-slot="dashboard-ranges" role="group" aria-label="Range">
            <button v-for="t in state.tabs" :key="t.id" type="button" data-slot="dashboard-range" :aria-pressed="t.active ? 'true' : 'false'" @click="controller.select(t.id)">{{ t.label }}</button>
          </div>
        </header>
        <AreaChart :series="state.series" :data="state.rows" :stacked="true" :format="{ notation: 'compact' }" />
      </div>
      <div data-slot="dashboard-card">
        <header data-slot="dashboard-card-head">
          <div>
            <h3 data-slot="dashboard-subheading">Breakdown</h3>
            <p data-slot="dashboard-note">{{ state.period }}</p>
          </div>
        </header>
        <PieChart :data="state.breakdown" :format="{ style: 'currency', currency: 'USD', notation: 'compact' }" />
      </div>
    </div>
  </section>
</template>
