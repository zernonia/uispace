<script setup lang="ts">
// Generated from registry/pro/sound-sphere/sound-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
// A sphere pulsing to an unheard beat, its surface rippling in rings; it leans toward the pointer and kicks on a click.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createSoundSphere } from '@uispace/pro/sound-sphere'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createSoundSphere({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'sound-sphere', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="sound-sphere" data-us="" ref="root">
    <canvas data-slot="sound-sphere-canvas" aria-hidden="true"></canvas>
    <div data-slot="sound-sphere-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
