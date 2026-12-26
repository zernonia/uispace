<script setup lang="ts">
// Generated from registry/deals-pipeline/deals-pipeline.spec.mjs: edit the spec, then run `pnpm generate`.
// Deals by size and days open on a scatter, the biggest in a table, and an owner filter that narrows both.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDealsPipeline, type Deal } from '@uispace/core/blocks/deals-pipeline'
import NativeSelect from './native-select.vue'
import ScatterChart from './scatter-chart.vue'
import DataTable from './data-table.vue'

const props = defineProps<{ heading?: string; subheading?: string; deals: Deal[]; currency?: string }>()
const emit = defineEmits<{ filter: [event: { owner: string }] }>()

const controller = createDealsPipeline({
  heading: props.heading,
  subheading: props.subheading,
  deals: props.deals,
  currency: props.currency,
  onFilter: (event) => emit('filter', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.deals, (value) => controller.setDeals(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'deals-pipeline', controller: controller, agent: {'actions':{'filter':'Show one owner’s deals: pass the owner as on the filter.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="deals-pipeline" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="deals-pipeline-bar">
      <dl data-slot="block-figures">
        <div v-for="f in state.figures" :key="f.id"><dt>{{ f.label }}</dt><dd>{{ f.value }}</dd></div>
      </dl>
      <NativeSelect :options="state.options" :value="state.owner" @valueChange="controller.filter($event.value)" />
    </div>
    <div data-slot="deals-pipeline-grid">
      <article data-slot="block-panel" data-panel="scatter">
        <header data-slot="block-panel-head"><h3>Value by days open</h3></header>
        <ScatterChart x-label="Days open" y-label="Value" :series="state.series" :points="state.points" />
      </article>
      <article data-slot="block-panel" data-panel="top">
        <header data-slot="block-panel-head"><h3>Biggest deals</h3></header>
        <DataTable :columns="state.columns" :rows="state.rows" />
      </article>
    </div>
  </section>
</template>
