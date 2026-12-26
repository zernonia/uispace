<script setup lang="ts">
// Generated from registry/pro/flames/flames.spec.mjs: edit the spec, then run `pnpm generate`.
// A fire licking up from the bottom edge to a white-hot core; it leans toward the pointer, holding stokes it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFlames } from '@uispace/pro/flames'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createFlames({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'flames', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="flames" data-us="" ref="root">
    <canvas data-slot="flames-canvas" aria-hidden="true"></canvas>
    <div data-slot="flames-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
