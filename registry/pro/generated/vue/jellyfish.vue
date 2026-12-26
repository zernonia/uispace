<script setup lang="ts">
// Generated from registry/pro/jellyfish/jellyfish.spec.mjs: edit the spec, then run `pnpm generate`.
// Translucent jellyfish pulsing through deep water with long tentacles trailing; they drift toward the pointer and all pulse at once on a click.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createJellyfish } from '@uispace/pro/jellyfish'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createJellyfish({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'jellyfish', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="jellyfish" data-us="" ref="root">
    <canvas data-slot="jellyfish-canvas" aria-hidden="true"></canvas>
    <div data-slot="jellyfish-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
