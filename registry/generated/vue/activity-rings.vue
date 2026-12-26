<script setup lang="ts">
// Generated from registry/activity-rings/activity-rings.spec.mjs: edit the spec, then run `pnpm generate`.
// Activity rings for move, exercise and stand, a sparkline of each over the week, and the day to look at.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createActivityRings, type RingDay } from '@uispace/core/blocks/activity-rings'
import PillTabs from './pill-tabs.vue'
import RadialBarChart from './radial-bar-chart.vue'
import Sparkline from './sparkline.vue'

const props = defineProps<{ heading?: string; subheading?: string; days: RingDay[]; day?: string }>()
const emit = defineEmits<{ dayChange: [event: { id: string }] }>()

const controller = createActivityRings({
  heading: props.heading,
  subheading: props.subheading,
  days: props.days,
  day: props.day,
  onDayChange: (event) => emit('dayChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.days, (value) => controller.setDays(value))
watch(() => props.day, (value) => controller.setDay(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'activity-rings', controller: controller, agent: {'actions':{'pick':'Look at one day: pass its id from state.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="activity-rings" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <PillTabs :items="state.tabs" :value="state.dayId" @change="controller.pick($event.item.id)" />
    <div data-slot="activity-rings-grid">
      <article data-slot="block-panel" data-panel="rings">
        <header data-slot="block-panel-head"><h3>Today</h3></header>
        <RadialBarChart :data="state.rings" :label="state.closed" />
      </article>
      <ul data-slot="activity-rings-trends">
        <li v-for="t in state.trends" :key="t.id">
          <div><b>{{ t.label }}</b><small>{{ t.text }}</small></div>
          <Sparkline :data="t.data" :label="t.label" />
        </li>
      </ul>
    </div>
  </section>
</template>
