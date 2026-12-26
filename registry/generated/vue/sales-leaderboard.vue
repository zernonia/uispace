<script setup lang="ts">
// Generated from registry/sales-leaderboard/sales-leaderboard.spec.mjs: edit the spec, then run `pnpm generate`.
// A sales leaderboard: reps ranked, a bar chart and the total; switch the period to re-rank.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSalesLeaderboard, type Rep } from '@uispace/core/blocks/sales-leaderboard'
import NumberTicker from './number-ticker.vue'
import PillTabs from './pill-tabs.vue'
import BarChart from './bar-chart.vue'

const props = defineProps<{ heading?: string; subheading?: string; reps: Rep[]; periods: { id: string; label: string }[]; period?: string; currency?: string }>()
const emit = defineEmits<{ periodChange: [event: { id: string }] }>()

const controller = createSalesLeaderboard({
  heading: props.heading,
  subheading: props.subheading,
  reps: props.reps,
  periods: props.periods,
  period: props.period,
  currency: props.currency,
  onPeriodChange: (event) => emit('periodChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.reps, (value) => controller.setReps(value))
watch(() => props.periods, (value) => controller.setPeriods(value))
watch(() => props.period, (value) => controller.setPeriod(value))
watch(() => props.currency, (value) => controller.setCurrency(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'sales-leaderboard', controller: controller, agent: {'actions':{'pick':'Switch the period: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="sales-leaderboard" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="sales-leaderboard-bar">
      <p>
        <small>Closed this period</small>
        <b>
          <NumberTicker :value="state.total" :format="state.format" />
        </b>
      </p>
      <PillTabs :items="state.tabs" :value="state.periodId" @change="controller.pick($event.item.id)" />
    </div>
    <div data-slot="sales-leaderboard-grid">
      <ol data-slot="sales-leaderboard-list">
        <li v-for="r in state.board" :key="r.id" :data-top="r.top ? '' : undefined">
          <span data-slot="sales-leaderboard-rank">{{ r.rank }}</span>
          <span data-slot="social-post-avatar" aria-hidden="true">
            <img v-if="r.avatar" alt="" decoding="async" :src="r.avatar" />
            {{ r.initials }}
          </span>
          <b>{{ r.name }}</b>
          <span>{{ r.amount }}</span>
        </li>
      </ol>
      <article data-slot="block-panel" data-panel="bars">
        <header data-slot="block-panel-head"><h3>By rep</h3></header>
        <BarChart :data="state.bars" />
      </article>
    </div>
  </section>
</template>
