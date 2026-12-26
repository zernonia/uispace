<script setup lang="ts">
// Generated from registry/dashboard-traffic/dashboard-traffic.spec.mjs: edit the spec, then run `pnpm generate`.
// A traffic panel: visitors by day as stacked columns, beside a ranked list with tabs for pages, sources and countries whose bars ease to each list.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDashboardTraffic, type TrafficList, type ChartSeries, type ChartRow } from '@uispace/core/blocks/dashboard-traffic'
import ColumnChart from './column-chart.vue'
import BarList from './bar-list.vue'

const props = defineProps<{ heading: string; subtitle?: string; series: ChartSeries[]; days: ChartRow[]; lists: TrafficList[] }>()

const controller = createDashboardTraffic({
  heading: props.heading,
  subtitle: props.subtitle,
  series: props.series,
  days: props.days,
  lists: props.lists,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subtitle, (value) => controller.setSubtitle(value))
watch(() => props.series, (value) => controller.setSeries(value))
watch(() => props.days, (value) => controller.setDays(value))
watch(() => props.lists, (value) => controller.setLists(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dashboard-traffic', controller: controller, agent: {'actions':{'select':'Switch the ranked list: pass the tab id (pages, sources or countries).'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="dashboard-traffic" data-block="" data-us="" ref="root">
    <div data-slot="dashboard-traffic-layout">
      <div data-slot="dashboard-card">
        <header data-slot="dashboard-card-head">
          <div>
            <h2 data-slot="dashboard-heading">{{ state.heading }}</h2>
            <p data-slot="dashboard-total">
              <b>{{ state.visitors }}</b>
              <span data-slot="dashboard-note">{{ state.subtitle }}</span>
            </p>
          </div>
        </header>
        <ColumnChart :series="state.series" :data="state.days" :stacked="true" :format="{ notation: 'compact' }" />
      </div>
      <div data-slot="dashboard-card">
        <div data-slot="dashboard-tabs" role="tablist" aria-label="Top lists">
          <button v-for="t in state.tabs" :key="t.id" type="button" role="tab" data-slot="dashboard-tab" :data-id="t.id" :aria-selected="t.active ? 'true' : 'false'" :tabindex="t.active ? 0 : -1" @click="controller.select(t.id)">{{ t.label }}</button>
        </div>
        <div data-slot="dashboard-tab-panel" role="tabpanel" :aria-label="state.listLabel">
          <BarList :data="state.items" :limit="6" :value-label="'visitors'" />
        </div>
      </div>
    </div>
  </section>
</template>
