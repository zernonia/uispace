<script setup lang="ts">
// Generated from registry/todo-check/todo-check.spec.mjs: edit the spec, then run `pnpm generate`.
// A checklist: ticks draw themselves and a line sweeps through finished items.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createTodoCheck, type Todo } from '@uispace/core/todo-check'

const props = defineProps<{ items: Todo[] }>()
const emit = defineEmits<{ toggle: [event: { item: Todo; done: boolean }] }>()

const controller = createTodoCheck({
  items: props.items,
  onToggle: (event) => emit('toggle', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'todo-check', controller: controller, agent: {'actions':{'toggle':'Tick or untick an item: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="todo-check" data-us="" ref="root">
    <ul data-slot="todo-check-list">
      <li v-for="item in state.items" :key="item.id" data-slot="todo-check-item" :data-done="item.done ? '' : undefined">
        <button type="button" role="checkbox" data-slot="todo-check-box" :aria-checked="item.done ? 'true' : 'false'" :aria-label="item.label" @click="controller.toggle(item.id)"></button>
        <span data-slot="todo-check-label">{{ item.label }}</span>
      </li>
    </ul>
    <p data-slot="todo-check-summary" aria-live="polite">{{ state.summary }}</p>
  </div>
</template>
