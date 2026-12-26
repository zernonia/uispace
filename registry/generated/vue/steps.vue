<script setup lang="ts">
// Generated from registry/steps/steps.spec.mjs: edit the spec, then run `pnpm generate`.
// Numbered steps; the line fills toward the current one and finished steps pop a check.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSteps, type Step } from '@uispace/core/steps'

const props = defineProps<{ items: Step[]; current?: number }>()

const controller = createSteps({
  items: props.items,
  current: props.current,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.current, (value) => controller.setCurrent(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'steps', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <ol data-slot="steps" data-us="" ref="root">
    <span data-slot="steps-line" aria-hidden="true"></span>
    <li v-for="step in state.steps" :key="step.id" data-slot="steps-item" :data-status="step.status" :aria-current="step.status === 'current' ? 'step' : undefined">
      <span data-slot="steps-dot">{{ step.number }}</span>
      <span data-slot="steps-label">{{ step.label }}</span>
    </li>
  </ol>
</template>
