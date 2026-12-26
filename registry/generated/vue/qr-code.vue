<script setup lang="ts">
// Generated from registry/qr-code/qr-code.spec.mjs: edit the spec, then run `pnpm generate`.
// Any text or link as a scannable QR code, crisp at any size and in the theme colour; it ripples in on change.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createQrCode, type QrLevel } from '@uispace/core/qr-code'

const props = defineProps<{ value: string; level?: QrLevel; label?: string }>()

const controller = createQrCode({
  value: props.value,
  level: props.level,
  label: props.label,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.level, (value) => controller.setLevel(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'qr-code', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="qr-code" role="img" data-us="" ref="root" :aria-label="state.label">
    <canvas data-slot="qr-code-canvas" aria-hidden="true"></canvas>
  </div>
</template>
