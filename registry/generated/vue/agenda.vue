<script setup lang="ts">
// Generated from registry/agenda/agenda.spec.mjs: edit the spec, then run `pnpm generate`.
// A day agenda: events placed on an hour grid by their times, a line for now, and the chosen event lifted with its details.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createAgenda, type AgendaEvent } from '@uispace/core/agenda'

const props = defineProps<{ events: AgendaEvent[]; day?: string; from?: number; to?: number; now?: string }>()
const emit = defineEmits<{ select: [event: { id: string }] }>()

const controller = createAgenda({
  events: props.events,
  day: props.day,
  from: props.from,
  to: props.to,
  now: props.now,
  onSelect: (event) => emit('select', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.events, (value) => controller.setEvents(value))
watch(() => props.day, (value) => controller.setDay(value))
watch(() => props.from, (value) => controller.setFrom(value))
watch(() => props.to, (value) => controller.setTo(value))
watch(() => props.now, (value) => controller.setNow(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'agenda', controller: controller, agent: {'actions':{'select':'Lift an event to show its details: pass the event id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="agenda" data-us="" ref="root">
    <header data-slot="agenda-head"><h3>{{ state.day }}</h3><small>{{ state.count }}</small></header>
    <div data-slot="agenda-grid">
      <span v-for="h in state.hours" :key="h.id" data-slot="agenda-hour" :style="{ '--top': h.top }">{{ h.label }}</span>
      <span v-if="state.hasNow" data-slot="agenda-now" aria-hidden="true" :style="{ '--top': state.now }"><i>{{ state.nowLabel }}</i></span>
      <button v-for="e in state.events" :key="e.id" type="button" data-slot="agenda-event" :data-tone="e.tone" :aria-pressed="e.on ? 'true' : 'false'" @click="controller.select(e.id)" :style="{ '--top': e.top, '--h': e.height, '--i': e.i }">
        <b>{{ e.title }}</b>
        <small>
          {{ e.time }}
          <template v-if="e.where">
             · 
            {{ e.where }}
          </template>
        </small>
      </button>
    </div>
  </section>
</template>
