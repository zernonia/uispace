<script setup lang="ts">
// Generated from registry/event-ticket/event-ticket.spec.mjs: edit the spec, then run `pnpm generate`.
// An event ticket with a perforated stub that tears off and swings away, a scannable-looking pattern from its code and a gentle tilt under the pointer.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createEventTicket } from '@uispace/core/event-ticket'

const props = defineProps<{ event: string; date: string; venue: string; seat?: string; holder?: string; code: string; hue?: number }>()
const emit = defineEmits<{ tear: [event: { code: string }] }>()

const controller = createEventTicket({
  event: props.event,
  date: props.date,
  venue: props.venue,
  seat: props.seat,
  holder: props.holder,
  code: props.code,
  hue: props.hue,
  onTear: (event) => emit('tear', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.event, (value) => controller.setEvent(value))
watch(() => props.date, (value) => controller.setDate(value))
watch(() => props.venue, (value) => controller.setVenue(value))
watch(() => props.seat, (value) => controller.setSeat(value))
watch(() => props.holder, (value) => controller.setHolder(value))
watch(() => props.code, (value) => controller.setCode(value))
watch(() => props.hue, (value) => controller.setHue(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'event-ticket', controller: controller, agent: {'actions':{'tear':'Tear the stub off the ticket.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="event-ticket" data-us="" ref="root" :data-torn="state.torn ? '' : undefined" :style="{ '--hue': state.hue }">
    <div data-slot="event-ticket-card">
      <div data-slot="event-ticket-main">
        <small data-slot="event-ticket-kicker">Admit one</small>
        <h3>{{ state.event }}</h3>
        <dl>
          <div><dt>Date</dt><dd>{{ state.date }}</dd></div>
          <div><dt>Venue</dt><dd>{{ state.venue }}</dd></div>
          <div v-if="state.seat"><dt>Seat</dt><dd>{{ state.seat }}</dd></div>
          <div v-if="state.holder"><dt>Name</dt><dd>{{ state.holder }}</dd></div>
        </dl>
      </div>
      <div data-slot="event-ticket-stub">
        <span data-slot="event-ticket-code" aria-hidden="true">
          <i v-for="c in state.cells" :key="c.id" :data-on="c.on ? '' : undefined"></i>
        </span>
        <small>{{ state.code }}</small>
      </div>
    </div>
    <button type="button" data-slot="button" data-variant="outline" data-size="sm" @click="controller.tear()">{{ state.action }}</button>
  </div>
</template>
