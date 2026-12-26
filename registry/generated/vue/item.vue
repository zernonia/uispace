<script setup lang="ts">
// Generated from registry/item/item.spec.mjs: edit the spec, then run `pnpm generate`.
// A row with media, a title and description, and actions, for lists, settings and results.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createItem } from '@uispace/core/item'

const props = defineProps<{ variant?: 'default' | 'outline' | 'muted' }>()
defineSlots<{ media?(props: {  }): unknown; title?(props: {  }): unknown; default?(props: {  }): unknown; actions?(props: {  }): unknown }>()

const controller = createItem({
  variant: props.variant,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.variant, (value) => controller.setVariant(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'item', controller: controller })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="item" data-us="" ref="root" :data-variant="state.variant ?? 'outline'">
    <div data-slot="item-media">
      <slot name="media">

      </slot>
    </div>
    <div data-slot="item-content">
      <div data-slot="item-title">
        <slot name="title">

        </slot>
      </div>
      <div data-slot="item-description">
        <slot>

        </slot>
      </div>
    </div>
    <div data-slot="item-actions">
      <slot name="actions">

      </slot>
    </div>
  </div>
</template>
