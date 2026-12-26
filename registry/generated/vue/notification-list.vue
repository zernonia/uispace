<script setup lang="ts">
// Generated from registry/notification-list/notification-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Notifications with unread dots that shrink away as they are read, one at a time or all at once, and items that fold out when dismissed.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createNotificationList, type Notice } from '@uispace/core/notification-list'

const props = defineProps<{ items: Notice[]; heading?: string }>()
const emit = defineEmits<{ open: [event: { id: string }]; dismiss: [event: { id: string }] }>()

const controller = createNotificationList({
  items: props.items,
  heading: props.heading,
  onOpen: (event) => emit('open', event),
  onDismiss: (event) => emit('dismiss', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.heading, (value) => controller.setHeading(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'notification-list', controller: controller, agent: {'actions':{'open':'Open a notification by its id, which marks it read.','readAll':'Mark every notification read.','dismiss':'Dismiss a notification by its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="notification-list" aria-label="Notifications" data-us="" ref="root">
    <header data-slot="notification-list-head">
      <h3>{{ state.heading }}</h3>
      <span data-slot="notification-list-count" :data-unread="state.unread ? '' : undefined">{{ state.count }}</span>
      <button type="button" data-slot="notification-list-read-all" :disabled="!state.unread" @click="controller.readAll()">Mark all read</button>
    </header>
    <ul data-slot="notification-list-items">
      <li v-for="n in state.items" :key="n.id" data-slot="notification-list-item" :data-unread="n.unread ? '' : undefined" :data-kind="n.kind" :style="{ '--i': n.i }">
        <span data-slot="notification-list-mark" aria-hidden="true">{{ n.mark }}</span>
        <button type="button" data-slot="notification-list-open" @click="controller.open(n.id)">
          <b>{{ n.title }}</b>
          <span>{{ n.text }}</span>
          <time>{{ n.time }}</time>
        </button>
        <span data-slot="notification-list-dot" aria-hidden="true"></span>
        <button type="button" data-slot="notification-list-dismiss" aria-label="Dismiss" @click="controller.dismiss(n.id)">×</button>
      </li>
    </ul>
    <p v-if="state.empty" data-slot="notification-list-empty">Nothing new. Enjoy the quiet.</p>
  </section>
</template>
