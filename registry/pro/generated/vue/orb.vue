<script setup lang="ts">
// Generated from registry/pro/orb/orb.spec.mjs: edit the spec, then run `pnpm generate`.
// A glossy, slowly churning sphere that turns to face the pointer.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createOrb } from '@uispace/pro/orb'

const props = defineProps<{ color?: string }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createOrb({
  color: props.color,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.color, (value) => controller.setColor(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'orb', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="orb" data-us="" ref="root">
    <canvas data-slot="orb-canvas" aria-hidden="true"></canvas>
    <div data-slot="orb-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
