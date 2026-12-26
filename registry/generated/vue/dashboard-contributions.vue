<script setup lang="ts">
// Generated from registry/dashboard-contributions/dashboard-contributions.spec.mjs: edit the spec, then run `pnpm generate`.
// A year of activity: a heatmap, the total counting up, streaks, the best day and a breakdown by language.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDashboardContributions, type HeatDatum, type BarListItem } from '@uispace/core/blocks/dashboard-contributions'
import NumberTicker from './number-ticker.vue'
import HeatmapChart from './heatmap-chart.vue'
import BarList from './bar-list.vue'

const props = defineProps<{ heading?: string; subheading?: string; days: HeatDatum[]; languages: BarListItem[]; unit?: string }>()

const controller = createDashboardContributions({
  heading: props.heading,
  subheading: props.subheading,
  days: props.days,
  languages: props.languages,
  unit: props.unit,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.days, (value) => controller.setDays(value))
watch(() => props.languages, (value) => controller.setLanguages(value))
watch(() => props.unit, (value) => controller.setUnit(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dashboard-contributions', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="dashboard-contributions" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="dashboard-contributions-top">
      <p data-slot="dashboard-contributions-total">
        <NumberTicker :value="state.total" />
        <span>{{ state.unit }} this half-year</span>
      </p>
      <dl data-slot="block-figures">
        <div v-for="f in state.figures" :key="f.id"><dt>{{ f.label }}</dt><dd>{{ f.value }}</dd></div>
      </dl>
    </div>
    <div data-slot="dashboard-contributions-grid">
      <article data-slot="block-panel" data-panel="heatmap">
        <header data-slot="block-panel-head"><h3>Activity</h3></header>
        <HeatmapChart :data="state.days" :unit="state.unit" />
      </article>
      <article data-slot="block-panel" data-panel="languages">
        <header data-slot="block-panel-head"><h3>Languages</h3></header>
        <BarList value-label="Commits" :data="state.languages" />
      </article>
    </div>
  </section>
</template>
