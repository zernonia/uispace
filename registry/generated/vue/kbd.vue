<script setup lang="ts">
// Generated from registry/kbd/kbd.spec.mjs: edit the spec, then run `pnpm generate`.
// A keyboard shortcut as keycaps ("mod+k" shows ⌘ K on a Mac); the keys press down when it is typed.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createKbd } from '@uispace/core/kbd'

const props = defineProps<{ keys: string[] | string }>()

const controller = createKbd({
  keys: props.keys,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.keys, (value) => controller.setKeys(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'kbd', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <span data-slot="kbd-group" data-us="" ref="root" :data-pressed="state.pressed ? '' : undefined">
    <kbd v-for="key in state.keys" :key="key.id" data-slot="kbd">{{ key.label }}</kbd>
  </span>
</template>
