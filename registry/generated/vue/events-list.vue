<script setup lang="ts">
// Generated from registry/events-list/events-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Upcoming events by month with date tiles; chips filter online from in person, and RSVP turns to Going while the seats left count down.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createEventsList, type EventItem } from '@uispace/core/blocks/events-list'

import { Radio, RadioGroup } from '@ui-sdk/vue/radio'

const props = defineProps<{ heading: string; subheading?: string; events: EventItem[]; button?: string; joined?: string }>()
const emit = defineEmits<{ rsvp: [event: { id: string; going: boolean }] }>()

const controller = createEventsList({
  heading: props.heading,
  subheading: props.subheading,
  events: props.events,
  button: props.button,
  joined: props.joined,
  onRsvp: (event) => emit('rsvp', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.events, (value) => controller.setEvents(value))
watch(() => props.button, (value) => controller.setButton(value))
watch(() => props.joined, (value) => controller.setJoined(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'events-list', controller: controller, agent: {'actions':{'filter':'Show \'all\', \'online\' or \'person\' (in person) events.','rsvp':'RSVP to an event, or take it back: pass the event id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="events-list" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <template v-if="state.filters">
      <RadioGroup data-part="events-list-chips" data-variant="chips" aria-label="Where" :value="state.filterPick" @value-change="($value: any) => controller.filter($value)">
        <Radio v-for="c in state.chips" :key="c.id" :value="c.id">{{ c.label }}</Radio>
      </RadioGroup>
    </template>
    <div data-slot="events-list-body">
      <section v-for="g in state.groups" :key="g.id" data-slot="events-list-month">
        <h3>{{ g.label }}</h3>
        <ul>
          <li v-for="e in g.items" :key="e.id" data-slot="events-list-event" :style="{ '--hue': e.hue, '--i': e.i }">
            <div data-slot="events-list-date" aria-hidden="true"><small>{{ e.month }}</small><b>{{ e.day }}</b></div>
            <div data-slot="events-list-what">
              <b>{{ e.title }}</b>
              <small>
                {{ e.month }}

                {{ e.day }}
                 · 
                {{ e.time }}
                 · 
                <span :data-online="e.online ? '' : undefined">{{ e.where }}</span>
              </small>
            </div>
            <span v-if="e.seats" data-slot="events-list-seats" :data-low="e.low ? '' : undefined">{{ e.seats }}</span>
            <button type="button" data-slot="events-list-rsvp" :aria-pressed="e.going ? 'true' : 'false'" :disabled="e.full" @click="controller.rsvp(e.id)">{{ e.label }}</button>
          </li>
        </ul>
      </section>
      <p v-if="state.empty" data-slot="events-list-empty">Nothing here yet. Check back soon.</p>
    </div>
  </section>
</template>
