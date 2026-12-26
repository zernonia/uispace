<script setup lang="ts">
// Generated from registry/loader/loader.spec.mjs: edit the spec, then run `pnpm generate`.
// A loading indicator in 130-odd styles: dots, bars, rings, spinners, morphing shapes, Apple-style and text loaders. Pure CSS, announced once by its label.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createLoader, type LoaderVariant } from '@uispace/core/loader'

const props = defineProps<{ variant?: LoaderVariant; label?: string; text?: string; size?: 'sm' | 'md' | 'lg' }>()

const controller = createLoader({
  variant: props.variant,
  label: props.label,
  text: props.text,
  size: props.size,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.variant, (value) => controller.setVariant(value))
watch(() => props.label, (value) => controller.setLabel(value))
watch(() => props.text, (value) => controller.setText(value))
watch(() => props.size, (value) => controller.setSize(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'loader', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <span role="status" data-slot="loader" data-us="" ref="root" :data-size="state.size">
    <span data-slot="loader-art" aria-hidden="true" :data-loader="state.variant" :style="{ '--n': state.count }">
      <i v-for="p in state.parts" :key="p.i" :style="{ '--i': p.i }">{{ p.t }}</i>
    </span>
    <span data-slot="loader-label">{{ state.label }}</span>
  </span>
</template>
