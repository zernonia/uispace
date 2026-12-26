<script setup lang="ts">
// Generated from registry/hero-calendar/hero-calendar.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with a week that defends itself: send it a meeting, or drag one onto a focus block, and the meeting springs to the nearest free time. One email field sits beside the promise.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createHeroCalendar, type CalendarEvent, type CalendarInvite } from '@uispace/core/blocks/hero-calendar'

const props = defineProps<{ heading: string; subheading?: string; placeholder?: string; button?: string; note?: string; done?: string; days: string[]; from?: number; to?: number; events: CalendarEvent[]; invites?: CalendarInvite[]; invite?: string; hint?: string; moved?: string }>()
const emit = defineEmits<{ subscribe: [event: { email: string }]; move: [event: { id: string; day: number; start: number }] }>()

const controller = createHeroCalendar({
  heading: props.heading,
  subheading: props.subheading,
  placeholder: props.placeholder,
  button: props.button,
  note: props.note,
  done: props.done,
  days: props.days,
  from: props.from,
  to: props.to,
  events: props.events,
  invites: props.invites,
  invite: props.invite,
  hint: props.hint,
  moved: props.moved,
  onSubscribe: (event) => emit('subscribe', event),
  onMove: (event) => emit('move', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.placeholder, (value) => controller.setPlaceholder(value))
watch(() => props.button, (value) => controller.setButton(value))
watch(() => props.note, (value) => controller.setNote(value))
watch(() => props.done, (value) => controller.setDone(value))
watch(() => props.days, (value) => controller.setDays(value))
watch(() => props.from, (value) => controller.setFrom(value))
watch(() => props.to, (value) => controller.setTo(value))
watch(() => props.events, (value) => controller.setEvents(value))
watch(() => props.invites, (value) => controller.setInvites(value))
watch(() => props.invite, (value) => controller.setInvite(value))
watch(() => props.hint, (value) => controller.setHint(value))
watch(() => props.moved, (value) => controller.setMoved(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'hero-calendar', controller: controller, agent: {'actions':{'receive':'Send the calendar a meeting and watch where it puts it.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="hero-calendar" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <div data-slot="hero-calendar-copy">
      <h1>{{ state.heading }}</h1>
      <div data-slot="hero-calendar-side">
        <p v-if="state.subheading">{{ state.subheading }}</p>
        <template v-if="!state.joined">
          <form data-slot="hero-calendar-form" novalidate>
            <input data-slot="hero-calendar-input" type="email" name="email" autocomplete="email" aria-label="Email address" :placeholder="state.placeholder" :aria-invalid="state.error ? 'true' : undefined" />
            <button type="submit" data-slot="button" data-variant="solid" data-size="lg">{{ state.button }}</button>
          </form>
        </template>
        <template v-else>
          <p data-slot="hero-calendar-done" role="status">{{ state.thanks }}</p>
        </template>
        <p data-slot="hero-calendar-note" aria-live="polite" :data-error="state.error ? '' : undefined">{{ state.error || state.note }}</p>
      </div>
    </div>
    <div data-slot="hero-calendar-week">
      <div data-slot="hero-calendar-bar">
        <p role="status">{{ state.news || state.hint }}</p>
        <button v-if="state.invite" type="button" data-slot="button" data-variant="outline" data-size="sm" :disabled="state.busy" @click="controller.receive()">{{ state.invite }}</button>
      </div>
      <div data-slot="hero-calendar-days" aria-hidden="true" :style="{ '--cols': state.cols }">
        <span v-for="d in state.days" :key="d.id">{{ d.label }}</span>
      </div>
      <div data-slot="hero-calendar-body" :style="{ '--cols': state.cols, '--rows': state.rows }">
        <div data-slot="hero-calendar-hours" aria-hidden="true">
          <span v-for="h in state.hours" :key="h.id">{{ h.label }}</span>
        </div>
        <ul data-slot="hero-calendar-list" aria-label="This week">
          <li v-for="e in state.events" :key="e.id" data-slot="hero-calendar-event" :data-id="e.id" :data-kind="e.kind" :data-guard="e.guard ? '' : undefined" :data-dragging="e.dragging ? '' : undefined" :data-guest="e.guest ? '' : undefined" :data-short="e.short ? '' : undefined" :style="{ '--d': e.d, '--s': e.s, '--l': e.l }">
            <div>
              <b>{{ e.title }}</b>
              <small aria-hidden="true">{{ e.when }}</small>
              <span data-slot="sr-only">{{ e.spoken }}</span>
              <small v-if="e.who" data-slot="hero-calendar-who">{{ e.who }}</small>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
