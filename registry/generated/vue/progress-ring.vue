<script setup lang="ts">
// Generated from registry/progress-ring/progress-ring.spec.mjs: edit the spec, then run `pnpm generate`.
// A circular meter whose arc springs to the value while the number counts along.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createProgressRing } from '@uispace/core/progress-ring'

const props = defineProps<{ value: number; max?: number }>()

const controller = createProgressRing({
  value: props.value,
  max: props.max,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.max, (value) => controller.setMax(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'progress-ring', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="progress-ring" role="progressbar" aria-label="Progress" aria-valuemin="0" data-us="" ref="root" :aria-valuemax="state.max" :aria-valuenow="state.value">
    <span data-slot="progress-ring-value">{{ state.label }}</span>
  </div>
</template>
