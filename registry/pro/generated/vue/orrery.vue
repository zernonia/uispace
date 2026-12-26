<script setup lang="ts">
// Generated from registry/pro/orrery/orrery.spec.mjs: edit the spec, then run `pnpm generate`.
// A brass clockwork solar system with planets on arms turning around a glowing sun; the pointer tilts it and a click winds it up.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createOrrery } from '@uispace/pro/orrery'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createOrrery({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'orrery', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="orrery" data-us="" ref="root">
    <canvas data-slot="orrery-canvas" aria-hidden="true"></canvas>
    <div data-slot="orrery-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
