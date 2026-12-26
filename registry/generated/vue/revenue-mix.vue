<script setup lang="ts">
// Generated from registry/revenue-mix/revenue-mix.spec.mjs: edit the spec, then run `pnpm generate`.
// Revenue mix: switch the view and the pie, the monthly columns and the total all redraw.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createRevenueMix, type MixView } from '@uispace/core/blocks/revenue-mix'
import NumberTicker from './number-ticker.vue'
import PillTabs from './pill-tabs.vue'
import PieChart from './pie-chart.vue'
import ColumnChart from './column-chart.vue'

const props = defineProps<{ heading?: string; subheading?: string; views: MixView[]; current?: string }>()
const emit = defineEmits<{ viewChange: [event: { view: string }] }>()

const controller = createRevenueMix({
  heading: props.heading,
  subheading: props.subheading,
  views: props.views,
  current: props.current,
  onViewChange: (event) => emit('viewChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.views, (value) => controller.setViews(value))
watch(() => props.current, (value) => controller.setCurrent(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'revenue-mix', controller: controller, agent: {'actions':{'pick':'Switch the view: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="revenue-mix" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="revenue-mix-bar">
      <p>
        <small>Revenue this year</small>
        <b>
          <NumberTicker :value="state.total" :format="state.format" />
        </b>
        <span data-slot="block-note">{{ state.lead }}</span>
      </p>
      <PillTabs :items="state.tabs" :value="state.viewId" @change="controller.pick($event.item.id)" />
    </div>
    <div data-slot="revenue-mix-grid">
      <article data-slot="block-panel" data-panel="share">
        <header data-slot="block-panel-head"><h3>Share</h3></header>
        <PieChart :data="state.slices" />
      </article>
      <article data-slot="block-panel" data-panel="monthly">
        <header data-slot="block-panel-head"><h3>By month</h3></header>
        <ColumnChart :series="state.series" :data="state.rows" :stacked="true" />
      </article>
    </div>
  </section>
</template>
