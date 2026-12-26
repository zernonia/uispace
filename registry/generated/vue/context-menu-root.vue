<script setup lang="ts">
// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// The context menu as parts: holds the menu, and reports the item picked (`select`). Put a Target and a Content inside.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createContextMenu, type MenuEntry } from '@uispace/core/context-menu'
import { provideContextMenuContext } from './context-menu-context'

const props = defineProps<{ items?: MenuEntry[] }>()
const emit = defineEmits<{ select: [event: { item: MenuEntry }] }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createContextMenu({
  items: props.items,
  onSelect: (event) => emit('select', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')
provideContextMenuContext({ controller, state })

watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'context-menu', controller: controller, agent: {'actions':{'select':'Choose a menu item: pass its id.','close':'Close the menu.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="context-menu" data-us="" ref="root">
    <slot>

    </slot>
  </div>
</template>
