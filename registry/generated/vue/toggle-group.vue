<script setup lang="ts">
// Generated from registry/toggle-group/toggle-group.spec.mjs: edit the spec, then run `pnpm generate`.
// Options where one (or several) can be on; a pill springs to the chosen one. Arrow keys move between them.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createToggleGroup, type ToggleOption } from '@uispace/core/toggle-group'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ items: ToggleOption[]; value?: string[]; multiple?: boolean }>(), { multiple: undefined })
const emit = defineEmits<{ valueChange: [event: { value: string[] }] }>()

const controller = createToggleGroup({
  items: props.items,
  value: props.value,
  multiple: props.multiple,
  onValueChange: (event) => emit('valueChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.multiple, (value) => controller.setMultiple(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'toggle-group', controller: controller, agent: {'actions':{'toggle':'Switch an option on or off: pass its value.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div role="group" data-slot="toggle-group" data-us="" ref="root" :data-multiple="state.multiple ? '' : undefined">
    <span data-slot="toggle-group-pill" aria-hidden="true"></span>
    <button v-for="item in state.items" :key="item.value" type="button" data-slot="toggle-group-item" :data-value="item.value" :aria-pressed="item.on ? 'true' : 'false'" :tabindex="item.tabindex" :disabled="item.disabled" @click="controller.toggle(item.value)">{{ item.label }}</button>
  </div>
</template>
