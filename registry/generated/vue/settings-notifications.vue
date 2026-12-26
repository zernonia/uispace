<script setup lang="ts">
// Generated from registry/settings-notifications/settings-notifications.spec.mjs: edit the spec, then run `pnpm generate`.
// Notification preferences as a grid of events by channel: a channel’s heading toggles its column, and Pause all dims the grid without losing the choices.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSettingsNotifications, type NotifyEvent } from '@uispace/core/blocks/settings-notifications'

const props = defineProps<{ events: NotifyEvent[]; channels?: string[]; value?: Record<string, string[]> }>()
const emit = defineEmits<{ change: [event: { value: Record<string, string[]>; paused: boolean }] }>()

const controller = createSettingsNotifications({
  events: props.events,
  channels: props.channels,
  value: props.value,
  onChange: (event) => emit('change', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.events, (value) => controller.setEvents(value))
watch(() => props.channels, (value) => controller.setChannels(value))
watch(() => props.value, (value) => controller.setValue(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'settings-notifications', controller: controller, agent: {'actions':{'flip':'Switch one event on a channel on or off: pass the event id and the channel id.','column':'Switch a whole channel on or off: pass the channel id.','pause':'Pause every notification, or resume them. The choices are kept.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="settings-notifications" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined" :data-paused="state.paused ? '' : undefined">
    <div data-slot="settings-notifications-card">
      <header>
        <div>
          <h2>Notifications</h2>
          <p>Choose what reaches you, and where.</p>
        </div>
        <label data-slot="settings-notifications-pause">
          Pause all
          <button type="button" role="switch" aria-label="Pause all" :aria-checked="state.paused ? 'true' : 'false'" @click="controller.pause()"><i></i></button>
        </label>
      </header>
      <div data-slot="settings-notifications-grid" role="table" aria-label="Notification channels">
        <div data-slot="settings-notifications-row" data-head="" role="row">
          <span role="columnheader">Event</span>
          <span v-for="c in state.channels" :key="c.id" role="columnheader">
            <button type="button" :aria-label="c.label" :aria-pressed="c.all ? 'true' : 'false'" @click="controller.column(c.c)">{{ c.c }}</button>
          </span>
        </div>
        <div v-for="r in state.rows" :key="r.id" data-slot="settings-notifications-row" role="row" :style="{ '--i': r.i }">
          <span role="rowheader"><b>{{ r.label }}</b><small>{{ r.text }}</small></span>
          <span v-for="x in r.cells" :key="x.id" role="cell">
            <button type="button" role="checkbox" data-slot="settings-notifications-check" :aria-checked="x.on ? 'true' : 'false'" :aria-label="x.label" :disabled="state.paused" @click="controller.flip(x.e, x.c)"></button>
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
