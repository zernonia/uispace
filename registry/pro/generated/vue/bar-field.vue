<script setup lang="ts">
// Generated from registry/pro/bar-field/bar-field.spec.mjs: edit the spec, then run `pnpm generate`.
// A city of glowing bars rising and falling in waves; bars swell under the pointer, holding makes them jump.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createBarField } from '@uispace/pro/bar-field'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createBarField({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'bar-field', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="bar-field" data-us="" ref="root">
    <canvas data-slot="bar-field-canvas" aria-hidden="true"></canvas>
    <div data-slot="bar-field-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
