<script setup lang="ts">
// Generated from registry/dashboard-funnel/dashboard-funnel.spec.mjs: edit the spec, then run `pnpm generate`.
// A conversion funnel beside where sign-ups came from, with the conversion rate and the biggest drop worked out.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDashboardFunnel, type ChartDatum, type DonutDatum } from '@uispace/core/blocks/dashboard-funnel'
import FunnelChart from './funnel-chart.vue'
import DonutChart from './donut-chart.vue'

const props = defineProps<{ heading?: string; subheading?: string; steps: ChartDatum[]; sources: DonutDatum[]; sourcesLabel?: string }>()

const controller = createDashboardFunnel({
  heading: props.heading,
  subheading: props.subheading,
  steps: props.steps,
  sources: props.sources,
  sourcesLabel: props.sourcesLabel,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.steps, (value) => controller.setSteps(value))
watch(() => props.sources, (value) => controller.setSources(value))
watch(() => props.sourcesLabel, (value) => controller.setSourcesLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dashboard-funnel', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="dashboard-funnel" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <dl data-slot="block-figures" data-cards="">
      <div v-for="f in state.figures" :key="f.id">
        <dt>{{ f.label }}</dt>
        <dd>{{ f.value }}<small>{{ f.note }}</small></dd>
      </div>
    </dl>
    <div data-slot="dashboard-funnel-grid">
      <article data-slot="block-panel" data-panel="funnel">
        <header data-slot="block-panel-head"><h3>Funnel</h3></header>
        <FunnelChart :data="state.steps" />
      </article>
      <article data-slot="block-panel" data-panel="sources">
        <header data-slot="block-panel-head"><h3>Where they came from</h3></header>
        <DonutChart :data="state.sources" :label="state.sourcesLabel" />
      </article>
    </div>
  </section>
</template>
