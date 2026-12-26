<script setup lang="ts">
// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// Right-click, long-press or Shift+F10 on an area for a menu at the pointer; arrows, Enter and Escape work.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createContextMenu, type MenuEntry } from '@uispace/core/context-menu'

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
    <div data-slot="context-menu-target" tabindex="0" aria-haspopup="menu">
      <slot>

      </slot>
    </div>
    <div v-if="state.open" role="menu" tabindex="-1" data-slot="context-menu-content" :style="{ '--menu-x': state.x + 'px', '--menu-y': state.y + 'px' }">
      <div v-for="row in state.rows" :key="row.id" role="none" data-slot="context-menu-row">
        <template v-if="row.separator">
          <div role="separator" data-slot="context-menu-separator"></div>
        </template>
        <template v-else>
          <button type="button" role="menuitem" tabindex="-1" data-slot="context-menu-item" :data-highlighted="row.highlighted ? '' : undefined" :data-danger="row.danger ? '' : undefined" :disabled="row.disabled" @click="controller.select(row.id)" @pointerenter="controller.hover(row.id)">
            <span>{{ row.label ?? '' }}</span>
            <kbd v-if="row.shortcut" data-slot="context-menu-shortcut">{{ row.shortcut ?? '' }}</kbd>
          </button>
        </template>
      </div>
    </div>
  </div>
</template>
