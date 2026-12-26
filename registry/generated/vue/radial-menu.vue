<script setup lang="ts">
// Generated from registry/radial-menu/radial-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// A round button that fans its actions out in an arc, one after another.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createRadialMenu, type RadialItem } from '@uispace/core/radial-menu'

const props = defineProps<{ items: RadialItem[] }>()
const emit = defineEmits<{ select: [event: { item: RadialItem }] }>()

const controller = createRadialMenu({
  items: props.items,
  onSelect: (event) => emit('select', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'radial-menu', controller: controller, agent: {'actions':{'toggle':'Fan the actions out, or fold them back.','select':'Choose an action: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="radial-menu" data-us="" ref="root" :data-open="state.open ? '' : undefined">
    <button v-for="item in state.items" :key="item.id" type="button" data-slot="radial-menu-item" :aria-label="item.label" :title="item.label" :tabindex="state.open ? 0 : -1" @click="controller.select(item.id)" :style="{ '--angle': item.angle, '--i': item.i }">{{ item.icon }}</button>
    <button type="button" data-slot="radial-menu-trigger" aria-label="Actions" :aria-expanded="state.open ? 'true' : 'false'" @click="controller.toggle()"></button>
  </div>
</template>
