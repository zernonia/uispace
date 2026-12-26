<script setup lang="ts">
// Generated from registry/pro/cursor-trail/cursor-trail.spec.mjs: edit the spec, then run `pnpm generate`.
// A glowing ribbon of light that follows the pointer and fades behind it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCursorTrail } from '@uispace/pro/cursor-trail'

const props = defineProps<{ color?: string }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createCursorTrail({
  color: props.color,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.color, (value) => controller.setColor(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'cursor-trail', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="cursor-trail" data-us="" ref="root">
    <canvas data-slot="cursor-trail-canvas" aria-hidden="true"></canvas>
    <div data-slot="cursor-trail-content">
      <slot>

      </slot>
    </div>
  </div>
</template>
