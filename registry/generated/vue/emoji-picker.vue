<script setup lang="ts">
// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// An emoji picker: search, category tabs that follow your scroll, arrow-key navigation, a live preview and your recent picks on top.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createEmojiPicker, type EmojiCategory } from '@uispace/core/emoji-picker'

const props = defineProps<{ categories?: EmojiCategory[]; recent?: string[]; columns?: number; placeholder?: string }>()
const emit = defineEmits<{ pick: [event: { emoji: string; name: string }] }>()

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
    <input type="search" data-slot="emoji-picker-search" autocomplete="off" :placeholder="state.placeholder" :aria-label="state.placeholder" />
    <nav data-slot="emoji-picker-tabs" aria-label="Categories">
      <button v-for="t in state.tabs" :key="t.id" type="button" data-slot="emoji-picker-tab" :aria-label="t.label" :title="t.label" :aria-current="t.on ? 'true' : undefined" @click="controller.go(t.id)">{{ t.icon }}</button>
      <span data-slot="emoji-picker-marker" aria-hidden="true"></span>
    </nav>
    <div data-slot="emoji-picker-grid" role="group" aria-label="Emoji">
      <section v-for="s in state.sections" :key="s.id" data-slot="emoji-picker-section" :data-section="s.id">
        <h4>{{ s.label }}</h4>
        <div data-slot="emoji-picker-items">
          <button v-for="x in s.items" :key="x.id" type="button" data-slot="emoji-picker-emoji" :aria-label="x.n" :tabindex="x.on ? 0 : -1" :data-active="x.on ? '' : undefined" :data-picked="x.picked ? '' : undefined" @pointerenter="controller.hover(x.id)" @focus="controller.hover(x.id)" @click="controller.pick(x.id)">{{ x.e }}</button>
        </div>
      </section>
      <p v-if="state.none" data-slot="emoji-picker-empty">No emoji for “{{ state.q }}”.</p>
    </div>
    <footer data-slot="emoji-picker-preview" aria-live="polite">
      <span data-slot="emoji-picker-preview-emoji" aria-hidden="true">{{ state.preview }}</span>
      <span data-slot="emoji-picker-preview-name">{{ state.previewName }}</span>
    </footer>
  </div>
</template>
