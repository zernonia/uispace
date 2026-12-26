<script setup lang="ts">
// Generated from registry/notification-center/notification-center.spec.mjs: edit the spec, then run `pnpm generate`.
// A notification centre: All and Unread tabs with counts, the list (open marks read, dismiss removes), Mark all read, and preferences.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createNotificationCenter, type Notice, type SettingsGroup } from '@uispace/core/blocks/notification-center'
import PillTabs from './pill-tabs.vue'
import NotificationList from './notification-list.vue'
import SettingsList from './settings-list.vue'

const props = defineProps<{ heading?: string; subheading?: string; items: Notice[]; groups: SettingsGroup[] }>()
const emit = defineEmits<{ open: [event: { id: string }] }>()

const controller = createNotificationCenter({
  heading: props.heading,
  subheading: props.subheading,
  items: props.items,
  groups: props.groups,
  onOpen: (event) => emit('open', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.groups, (value) => controller.setGroups(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'notification-center', controller: controller, agent: {'actions':{'tab':'Switch between all and unread: pass the tab id.','open':'Open a notification, which marks it read: pass its id.','dismiss':'Remove a notification: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="notification-center" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="notification-center-grid">
      <div data-slot="notification-center-inbox">
        <PillTabs :items="state.tabs" :value="state.tab" @change="controller.tab($event.item.id)" />
        <NotificationList :items="state.shown" @open="controller.open($event.id)" @dismiss="controller.dismiss($event.id)" />
        <p v-if="state.empty" data-slot="block-note">You are all caught up.</p>
      </div>
      <SettingsList :groups="state.groups" />
    </div>
  </section>
</template>
