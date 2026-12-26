<script setup lang="ts">
// Generated from registry/pro/ink-smoke/ink-smoke.spec.mjs: edit the spec, then run `pnpm generate`.
// Coloured ink curling through water from folded noise; the pointer stirs it, holding pours more.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createInkSmoke } from '@uispace/pro/ink-smoke'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createInkSmoke({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'ink-smoke', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="ink-smoke" data-us="" ref="root">
    <canvas data-slot="ink-smoke-canvas" aria-hidden="true"></canvas>
    <div data-slot="ink-smoke-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
