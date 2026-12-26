<script setup lang="ts">
// Generated from registry/dashboard-overview/dashboard-overview.spec.mjs: edit the spec, then run `pnpm generate`.
// A dashboard overview: switch the range and the stat cards, the traffic chart and the top pages all redraw.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDashboardOverview, type OverviewRange } from '@uispace/core/blocks/dashboard-overview'
import PillTabs from './pill-tabs.vue'
import StatCard from './stat-card.vue'
import AreaChart from './area-chart.vue'
import BarList from './bar-list.vue'

const props = defineProps<{ heading?: string; subheading?: string; ranges: OverviewRange[]; range?: string }>()
const emit = defineEmits<{ rangeChange: [event: { range: string }] }>()

const controller = createDashboardOverview({
  heading: props.heading,
  subheading: props.subheading,
  ranges: props.ranges,
  range: props.range,
  onRangeChange: (event) => emit('rangeChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.ranges, (value) => controller.setRanges(value))
watch(() => props.range, (value) => controller.setRange(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dashboard-overview', controller: controller, agent: {'actions':{'range':'Switch the time range: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="dashboard-overview" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="dashboard-overview-bar">
      <p>Overview</p>
      <PillTabs :items="state.tabs" :value="state.rangeId" @change="controller.range($event.item.id)" />
    </div>
    <ul data-slot="dashboard-overview-stats">
      <li v-for="s in state.stats" :key="s.id">
        <StatCard :label="s.label" :value="s.value" :previous="s.previous" :format="s.format" :points="s.points" :better="s.better" :period="s.period" />
      </li>
    </ul>
    <div data-slot="dashboard-overview-grid">
      <article data-slot="block-panel" data-panel="traffic">
        <header data-slot="block-panel-head"><h3>Traffic by source</h3></header>
        <AreaChart :series="state.series" :data="state.rows" />
      </article>
      <article data-slot="block-panel" data-panel="pages">
        <header data-slot="block-panel-head"><h3>Top pages</h3></header>
        <BarList value-label="Views" :data="state.pages" />
      </article>
    </div>
  </section>
</template>
