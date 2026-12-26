<script setup lang="ts">
// Generated from registry/dashboard-goals/dashboard-goals.spec.mjs: edit the spec, then run `pnpm generate`.
// Goals as rings that fill to how far along each is, and an overall score on a gauge.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDashboardGoals, type GoalItem, type GaugeZone } from '@uispace/core/blocks/dashboard-goals'
import GaugeChart from './gauge-chart.vue'
import ProgressRing from './progress-ring.vue'

const props = defineProps<{ heading?: string; subheading?: string; goals: GoalItem[]; score: number; scoreLabel?: string; zones?: GaugeZone[] }>()

const controller = createDashboardGoals({
  heading: props.heading,
  subheading: props.subheading,
  goals: props.goals,
  score: props.score,
  scoreLabel: props.scoreLabel,
  zones: props.zones,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.goals, (value) => controller.setGoals(value))
watch(() => props.score, (value) => controller.setScore(value))
watch(() => props.scoreLabel, (value) => controller.setScoreLabel(value))
watch(() => props.zones, (value) => controller.setZones(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dashboard-goals', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="dashboard-goals" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="dashboard-goals-grid">
      <article data-slot="block-panel" data-panel="score">
        <header data-slot="block-panel-head"><h3>{{ state.scoreLabel }}</h3></header>
        <GaugeChart :value="state.score" :zones="state.zones" :label="state.scoreLabel" />
      </article>
      <article data-slot="block-panel" data-panel="goals">
        <header data-slot="block-panel-head">
          <h3>Quarter goals</h3>
          <span data-slot="block-note">{{ state.met }}</span>
        </header>
        <ul data-slot="dashboard-goals-list">
          <li v-for="g in state.goals" :key="g.id" :data-met="g.met ? '' : undefined">
            <ProgressRing :value="g.percent" />
            <div><b>{{ g.label }}</b><small>{{ g.text }}</small></div>
          </li>
        </ul>
      </article>
    </div>
  </section>
</template>
