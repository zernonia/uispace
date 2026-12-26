<script setup lang="ts">
// Generated from registry/spinner/spinner.spec.mjs: edit the spec, then run `pnpm generate`.
// A loading indicator, announced to screen readers by its label.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSpinner } from '@uispace/core/spinner'

const props = defineProps<{ size?: 'sm' | 'md' | 'lg'; label?: string }>()

const controller = createSpinner({
  size: props.size,
  label: props.label,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.size, (value) => controller.setSize(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'spinner', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <span role="status" data-slot="spinner" data-us="" ref="root" :data-size="state.size ?? 'md'">
    <span data-slot="spinner-ring" aria-hidden="true"></span>
    <span data-slot="spinner-label">{{ state.label ?? 'Loading…' }}</span>
  </span>
</template>
