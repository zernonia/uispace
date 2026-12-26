<script setup lang="ts">
// Generated from registry/barcode/barcode.spec.mjs: edit the spec, then run `pnpm generate`.
// Barcodes that scan: Code 128, EAN-13, UPC-A and Code 39 as crisp SVG, with the check digit worked out for you. The bars grow in when the value changes.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createBarcode, type BarcodeFormat } from '@uispace/core/barcode'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ value: string; format?: BarcodeFormat; showText?: boolean; label?: string }>(), { showText: undefined })

const controller = createBarcode({
  value: props.value,
  format: props.format,
  showText: props.showText,
  label: props.label,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.format, (value) => controller.setFormat(value))
watch(() => props.showText, (value) => controller.setShowText(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'barcode', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="barcode" data-us="" ref="root" :data-invalid="state.ok ? undefined : ''">
    <template v-if="state.ok">
      <svg data-slot="barcode-bars" preserveAspectRatio="none" role="img" :viewBox="state.box" :aria-label="state.label" :style="{ '--w': state.width }">
        <rect v-for="b in state.bars" :key="b.id" y="0" height="60" :x="b.x" :width="b.w" :style="{ '--d': b.d }"></rect>
      </svg>
    </template>
    <template v-else>
      <p data-slot="barcode-error" role="alert">{{ state.label }}</p>
    </template>
    <figcaption v-if="state.text" data-slot="barcode-text" aria-hidden="true">{{ state.text }}</figcaption>
  </figure>
</template>
