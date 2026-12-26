<script setup lang="ts">
// Generated from registry/pro/hologram-card/hologram-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A floating holographic card with foil, scanlines and glitches; it tilts toward the pointer.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createHologramCard } from '@uispace/pro/hologram-card'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createHologramCard({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'hologram-card', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="hologram-card" data-us="" ref="root">
    <canvas data-slot="hologram-card-canvas" aria-hidden="true"></canvas>
    <div data-slot="hologram-card-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
