<script setup lang="ts">
// Generated from registry/pro/card-fan/card-fan.spec.mjs: edit the spec, then run `pnpm generate`.
// A hand of glossy cards fanned out in 3D; the card under the pointer rises toward you and a click riffles them into a new order.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCardFan } from '@uispace/pro/card-fan'

const props = defineProps<{ colors?: string[]; speed?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createCardFan({
  colors: props.colors,
  speed: props.speed,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.speed, (value) => controller.setSpeed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'card-fan', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="card-fan" data-us="" ref="root">
    <canvas data-slot="card-fan-canvas" aria-hidden="true"></canvas>
    <div data-slot="card-fan-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
