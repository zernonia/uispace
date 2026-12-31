<script setup lang="ts">
// Generated from registry/event-calendar/event-calendar.spec.mjs: edit the spec, then run `pnpm generate`.
// A month, a week or a day of events. Drag one to move it, pull its edge to stretch it, draw on the empty hours to add one, or do it all from the keyboard.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createEventCalendar, type CalendarItem, type CalendarView, type CalendarChange } from '@uispace/core/event-calendar'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/vue/segmented-control'

const props = defineProps<{ items: CalendarItem[]; period?: CalendarView; date?: string; now?: string; from?: number; to?: number; step?: number; weekStart?: number }>()
const emit = defineEmits<{ itemsChange: [event: { items: CalendarItem[]; item: CalendarItem; change: CalendarChange }]; pick: [event: { item: CalendarItem }]; periodChange: [event: { period: CalendarView; date: string }] }>()

const controller = createEventCalendar({
  items: props.items,
  period: props.period,
  date: props.date,
  now: props.now,
  from: props.from,
  to: props.to,
  step: props.step,
  weekStart: props.weekStart,
  onItemsChange: (event) => emit('itemsChange', event),
  onPick: (event) => emit('pick', event),
  onPeriodChange: (event) => emit('periodChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.period, (value) => controller.setPeriod(value))
watch(() => props.date, (value) => controller.setDate(value))
watch(() => props.now, (value) => controller.setNow(value))
watch(() => props.from, (value) => controller.setFrom(value))
watch(() => props.to, (value) => controller.setTo(value))
watch(() => props.step, (value) => controller.setStep(value))
watch(() => props.weekStart, (value) => controller.setWeekStart(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'event-calendar', controller: controller, agent: {'actions':{'show':'Change the view: pass \'day\', \'week\' or \'month\'.','go':'Forward or back by what is shown: pass 1 or -1; 0 goes to today.','openDay':'Open one day: pass its date, \'YYYY-MM-DD\'.','pick':'Pick an event: pass its id.','add':'Add an event: pass a title, a start and an end (\'YYYY-MM-DDTHH:MM\').','moveTo':'Move an event: pass its id and the new start. It keeps its length.','rename':'Rename an event: pass its id and the title.','remove':'Remove an event: pass its id.'},'confirm':{'remove':'Remove this event from the calendar?'},'live':['line']} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="event-calendar" data-us="" ref="root" :data-view="state.view" :data-dragging="state.dragging ? '' : undefined" :aria-label="state.title" :style="{ '--cols': state.cols, '--weeks': state.weeks, '--span': state.span }">
    <header data-slot="event-calendar-bar">
      <h3 data-slot="event-calendar-title" aria-live="polite">{{ state.title }}</h3>
      <div data-slot="event-calendar-nav">
        <button type="button" data-slot="event-calendar-step" :aria-label="'Previous ' + state.unit" @click="controller.go(-1)">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3.5 5.5 8l4.5 4.5"></path></svg>
        </button>
        <button type="button" data-slot="event-calendar-today" @click="controller.go(0)">Today</button>
        <button type="button" data-slot="event-calendar-step" :aria-label="'Next ' + state.unit" @click="controller.go(1)">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3.5 4.5 4.5L6 12.5"></path></svg>
        </button>
      </div>
      <SegmentedControl data-part="event-calendar-views" aria-label="View" :value="state.view" @value-change="($value: any) => controller.show($value)">
        <SegmentedControlIndicator></SegmentedControlIndicator>
        <SegmentedControlItem v-for="v in state.views" :key="v.id" :value="v.id">{{ v.label }}</SegmentedControlItem>
      </SegmentedControl>
    </header>
    <div data-slot="event-calendar-heads">
      <div v-for="h in state.heads" :key="h.id" data-slot="event-calendar-head" :data-today="h.today ? '' : undefined">
        <span>{{ h.name }}</span>
        <button v-if="h.num" type="button" data-slot="event-calendar-num" :aria-label="'Open ' + h.aria" @click="controller.openDay(h.id)">{{ h.num }}</button>
      </div>
    </div>
    <div v-if="state.strip" data-slot="event-calendar-strip" :style="{ '--rows': state.stripRows }">
      <span data-slot="event-calendar-strip-label">All day</span>
      <div data-slot="event-calendar-strip-lane">
        <button v-for="s in state.strips" :key="s.key" type="button" data-slot="event-calendar-whole" :aria-label="s.aria" :data-picked="s.picked ? '' : undefined" @click="controller.pick(s.id)" :style="{ '--c': s.color, '--x': s.x, '--w': s.w, '--row': s.row }">{{ s.title }}</button>
      </div>
    </div>
    <div data-slot="event-calendar-body">
      <div v-if="state.timed" data-slot="event-calendar-hours" aria-hidden="true">
        <span v-for="t in state.hours" :key="t.id">{{ t.label }}</span>
      </div>
      <div data-slot="event-calendar-sheet">
        <div data-slot="event-calendar-cells">
          <div v-for="d in state.cells" :key="d.id" data-slot="event-calendar-cell" :data-today="d.today ? '' : undefined" :data-off="d.off ? '' : undefined" :data-rest="d.rest ? '' : undefined">
            <button v-if="d.num" type="button" data-slot="event-calendar-num" :aria-label="'Open ' + d.aria" @click="controller.openDay(d.id)">{{ d.num }}</button>
          </div>
        </div>
        <div v-if="state.line" data-slot="event-calendar-now" aria-hidden="true" :style="{ '--x': state.line?.x, '--y': state.line?.y, '--w': state.line?.w }"><span>{{ state.line?.label }}</span></div>
        <div v-for="e in state.boxes" :key="e.key" data-slot="event-calendar-event" :data-id="e.id" :data-whole="e.whole ? '' : undefined" :data-small="e.small ? '' : undefined" :data-first="e.first ? '' : undefined" :data-last="e.last ? '' : undefined" :data-picked="e.picked ? '' : undefined" :data-dragging="e.dragging ? '' : undefined" :data-fixed="e.fixed ? '' : undefined" :style="{ '--c': e.color, '--x': e.x, '--y': e.y, '--w': e.w, '--h': e.h, '--z': e.z }">
          <button type="button" data-slot="event-calendar-press" :aria-label="e.aria" :aria-pressed="e.picked ? 'true' : 'false'">
            <b>{{ e.title }}</b>
            <small v-if="e.time">{{ e.time }}</small>
            <small v-if="e.place">{{ e.place }}</small>
          </button>
          <input v-if="e.naming" data-slot="event-calendar-name" type="text" placeholder="New event" aria-label="Event title" autocomplete="off" />
          <span v-if="state.timed && !e.fixed" data-slot="event-calendar-edge" data-edge="start" aria-hidden="true"></span>
          <span v-if="state.timed && !e.fixed" data-slot="event-calendar-edge" data-edge="end" aria-hidden="true"></span>
        </div>
        <button v-for="m in state.more" :key="m.id" type="button" data-slot="event-calendar-more" :aria-label="m.aria" @click="controller.openDay(m.day)" :style="{ '--x': m.x, '--y': m.y }">{{ m.label }}</button>
      </div>
    </div>
    <p data-slot="sr-only" aria-live="polite">{{ state.said }}</p>
  </section>
</template>
