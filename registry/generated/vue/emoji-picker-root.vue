<script setup lang="ts">
// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The emoji picker as parts: holds the controller, and the parts inside (search, tabs, grid, empty, preview) go in any order.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createEmojiPicker, type EmojiCategory } from '@uispace/core/emoji-picker'
import { provideEmojiPickerContext } from './emoji-picker-context'

const props = defineProps<{ categories?: EmojiCategory[]; recent?: string[]; columns?: number; placeholder?: string }>()
const emit = defineEmits<{ pick: [event: { emoji: string; name: string }] }>()
defineSlots<{ default?(props: {  }): unknown }>()

const controller = createEmojiPicker({
  categories: props.categories,
  recent: props.recent,
  columns: props.columns,
  placeholder: props.placeholder,
  onPick: (event) => emit('pick', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')
provideEmojiPickerContext({ controller, state })

watch(() => props.categories, (value) => controller.setCategories(value))
watch(() => props.recent, (value) => controller.setRecent(value))
watch(() => props.columns, (value) => controller.setColumns(value))
watch(() => props.placeholder, (value) => controller.setPlaceholder(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'emoji-picker', controller: controller, agent: {'actions':{'search':'Filter the emoji: pass the search text.','go':'Scroll to a category: pass its id.','pick':'Choose an emoji: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="emoji-picker" data-us="" ref="root" :data-searching="state.searching ? '' : undefined" :style="{ '--cols': state.columns, '--tab': state.tab, '--tabs': state.tabs.length }">
    <slot>

    </slot>
  </div>
</template>
