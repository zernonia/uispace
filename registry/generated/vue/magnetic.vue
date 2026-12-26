<script setup lang="ts">
// Generated from registry/magnetic/magnetic.spec.mjs: edit the spec, then run `pnpm generate`.
// Whatever you put inside leans toward a nearby pointer and springs back when it leaves.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createMagnetic } from '@uispace/core/magnetic'

const props = defineProps<{ strength?: number }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createMagnetic({
  strength: props.strength,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.strength, (value) => controller.setStrength(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'magnetic', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <span data-slot="magnetic" data-us="" ref="root">
    <span data-slot="magnetic-content">
      <slot>

      </slot>
    </span>
  </span>
</template>
