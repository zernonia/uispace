<script setup lang="ts">
// Generated from registry/pin-list/pin-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Pin an item and it flies up into the pinned group (unpin sends it back), with the rest making room.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPinList, type PinItem } from '@uispace/core/pin-list'

const props = defineProps<{ items: PinItem[] }>()
const emit = defineEmits<{ pinChange: [event: { item: PinItem; pinned: boolean }] }>()

const controller = createPinList({
  items: props.items,
  onPinChange: (event) => emit('pinChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'pin-list', controller: controller, agent: {'actions':{'toggle':'Pin or unpin an item: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="pin-list" data-us="" ref="root">
    <p v-if="state.pinned.length" data-slot="pin-list-heading">Pinned</p>
    <ul data-slot="pin-list-group" data-group="pinned">
      <li v-for="item in state.pinned" :key="item.id" data-slot="pin-list-item" data-pinned="" :data-id="item.id">
        <div data-slot="pin-list-text"><b>{{ item.title }}</b><small>{{ item.meta ?? '' }}</small></div>
        <button type="button" data-slot="pin-list-pin" aria-pressed="true" :aria-label="'Unpin ' + item.title" @click="controller.toggle(item.id)"></button>
      </li>
    </ul>
    <p data-slot="pin-list-heading">All</p>
    <ul data-slot="pin-list-group" data-group="rest">
      <li v-for="item in state.rest" :key="item.id" data-slot="pin-list-item" :data-id="item.id">
        <div data-slot="pin-list-text"><b>{{ item.title }}</b><small>{{ item.meta ?? '' }}</small></div>
        <button type="button" data-slot="pin-list-pin" aria-pressed="false" :aria-label="'Pin ' + item.title" @click="controller.toggle(item.id)"></button>
      </li>
    </ul>
  </div>
</template>
