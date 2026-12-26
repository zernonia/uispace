<script setup lang="ts">
// Generated from registry/ripple/ripple.spec.mjs: edit the spec, then run `pnpm generate`.
// Wrap a button: each press sends a ripple out from the point you pressed.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef } from 'vue'
import { createRipple } from '@uispace/core/ripple'

const props = defineProps<{  }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createRipple({
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'ripple', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <span data-slot="ripple" data-us="" ref="root">
    <slot>

    </slot>
    <span data-slot="ripple-layer" aria-hidden="true"></span>
  </span>
</template>
