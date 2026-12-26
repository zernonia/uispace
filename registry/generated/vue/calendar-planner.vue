<script setup lang="ts">
// Generated from registry/calendar-planner/calendar-planner.spec.mjs: edit the spec, then run `pnpm generate`.
// A planner: a week calendar beside the day’s agenda; picking a day shows its events.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCalendarPlanner, type AgendaEvent } from '@uispace/core/blocks/calendar-planner'
import MiniCalendar from './mini-calendar.vue'
import Agenda from './agenda.vue'

const props = defineProps<{ heading?: string; subheading?: string; days: Record<string, AgendaEvent[]>; value?: string; from?: number; to?: number }>()
const emit = defineEmits<{ select: [event: { date: string }] }>()

const controller = createCalendarPlanner({
  heading: props.heading,
  subheading: props.subheading,
  days: props.days,
  value: props.value,
  from: props.from,
  to: props.to,
  onSelect: (event) => emit('select', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.days, (value) => controller.setDays(value))
watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.from, (value) => controller.setFrom(value))
watch(() => props.to, (value) => controller.setTo(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'calendar-planner', controller: controller, agent: {'actions':{'pick':'Show a day’s events: pass the date as YYYY-MM-DD.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="calendar-planner" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="calendar-planner-grid">
      <article data-slot="block-panel" data-panel="calendar">
        <header data-slot="block-panel-head"><h3>This week</h3></header>
        <MiniCalendar :value="state.value" @valueChange="controller.pick($event.value)" />
        <ul data-slot="calendar-planner-busy">
          <li v-for="d in state.busy" :key="d.id">
            <button type="button" :aria-current="d.on ? 'date' : undefined" @click="controller.pick(d.id)">{{ d.label }}<b>{{ d.count }}</b></button>
          </li>
        </ul>
      </article>
      <Agenda :events="state.events" :day="state.day" :from="state.from" :to="state.to" />
    </div>
  </section>
</template>
