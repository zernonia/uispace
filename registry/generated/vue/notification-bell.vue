<script setup lang="ts">
// Generated from registry/notification-bell/notification-bell.spec.mjs: edit the spec, then run `pnpm generate`.
// A notification bell that swings and bumps its badge when something new arrives; it opens to the latest, and the count clears once they are seen.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createNotificationBell, type Notice } from '@uispace/core/notification-bell'

const props = defineProps<{ items: Notice[] }>()
const emit = defineEmits<{ open: [event: { id: string }] }>()

const controller = createNotificationBell({
  items: props.items,
  onOpen: (event) => emit('open', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'notification-bell', controller: controller, agent: {'actions':{'toggle':'Open the notifications, or close them.','close':'Close the notifications.','choose':'Open a notification: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="notification-bell" ref="root" :data-open="state.open ? '' : undefined">
    <button type="button" data-slot="notification-bell-button" :aria-label="state.label" :aria-expanded="state.open ? 'true' : 'false'" :data-ringing="state.ringing ? '' : undefined" @click="controller.toggle()">
      <span data-slot="notification-bell-icon" aria-hidden="true"></span>
      <span v-if="state.any" data-slot="notification-bell-badge" aria-hidden="true" :data-bump="state.bump">{{ state.count }}</span>
    </button>
    <div v-if="state.open" data-slot="notification-bell-panel" role="dialog" aria-label="Notifications">
      <p data-slot="notification-bell-title">Notifications</p>
      <ul>
        <li v-for="n in state.items" :key="n.id" :data-unread="n.unread ? '' : undefined" :style="{ '--i': n.i }">
          <button type="button" @click="controller.choose(n.id)"><b>{{ n.title }}</b><small>{{ n.time }}</small></button>
        </li>
      </ul>
    </div>
  </div>
</template>
