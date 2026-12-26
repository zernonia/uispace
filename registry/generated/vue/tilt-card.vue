<script setup lang="ts">
// Generated from registry/tilt-card/tilt-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A card that turns toward the pointer in 3D, with glare where the light catches it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createTiltCard } from '@uispace/core/tilt-card'

const props = defineProps<{ max?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createTiltCard({
  max: props.max,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.max, (value) => controller.setMax(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'tilt-card', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="tilt-card" data-us="" ref="root">
    <div data-slot="tilt-card-inner">
      <slot>

      </slot>
      <span data-slot="tilt-card-glare" aria-hidden="true"></span>
    </div>
  </div>
</template>
