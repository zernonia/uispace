<script setup lang="ts">
// Generated from registry/status/status.spec.mjs: edit the spec, then run `pnpm generate`.
// A live dot and label for operational, degraded, down and maintenance states.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createStatus, type StatusKind } from '@uispace/core/status'

const props = defineProps<{ status?: StatusKind; label?: string }>()

const controller = createStatus({
  status: props.status,
  label: props.label,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.status, (value) => controller.setStatus(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'status', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <span data-slot="status" data-us="" ref="root" :data-status="state.status">
    <span data-slot="status-dot" aria-hidden="true"></span>
    <span data-slot="status-label">{{ state.text }}</span>
  </span>
</template>
