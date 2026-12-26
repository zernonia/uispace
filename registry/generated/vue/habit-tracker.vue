<script setup lang="ts">
// Generated from registry/habit-tracker/habit-tracker.spec.mjs: edit the spec, then run `pnpm generate`.
// Habits for the week: tick each day, see streaks, the week’s ring and a trend per habit.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createHabitTracker, type Habit } from '@uispace/core/blocks/habit-tracker'
import ProgressRing from './progress-ring.vue'
import Sparkline from './sparkline.vue'

const props = defineProps<{ heading?: string; subheading?: string; habits: Habit[]; days?: string[] }>()
const emit = defineEmits<{ toggle: [event: { id: string; day: number; done: boolean }] }>()

const controller = createHabitTracker({
  heading: props.heading,
  subheading: props.subheading,
  habits: props.habits,
  days: props.days,
  onToggle: (event) => emit('toggle', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.habits, (value) => controller.setHabits(value))
watch(() => props.days, (value) => controller.setDays(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'habit-tracker', controller: controller, agent: {'actions':{'toggle':'Tick or untick a habit on a day: pass \'habitId:dayIndex\', like \'read:2\' (days count from 0).'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="habit-tracker" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="habit-tracker-grid">
      <div data-slot="habit-tracker-ring">
        <ProgressRing :value="state.percent" />
        <b aria-live="polite">{{ state.summary }}</b>
      </div>
      <ul data-slot="habit-tracker-list">
        <li v-for="h in state.habits" :key="h.id">
          <div data-slot="habit-tracker-name">
            <span aria-hidden="true">{{ h.icon }}</span>
            <b>{{ h.label }}</b>
            <small>{{ h.streak }}</small>
          </div>
          <div data-slot="habit-tracker-days" role="group" :aria-label="h.label">
            <button v-for="c in h.cells" :key="c.id" type="button" role="checkbox" :aria-checked="c.on ? 'true' : 'false'" :aria-label="c.label" @click="controller.toggle(c.id)">{{ c.d }}</button>
          </div>
          <Sparkline :data="h.history" :label="h.label" />
        </li>
      </ul>
    </div>
  </section>
</template>
