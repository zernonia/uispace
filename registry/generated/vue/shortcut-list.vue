<script setup lang="ts">
// Generated from registry/shortcut-list/shortcut-list.spec.mjs: edit the spec, then run `pnpm generate`.
// A keyboard shortcut sheet in groups, filtered as you type with the matching words marked.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createShortcutList, type ShortcutGroup } from '@uispace/core/shortcut-list'

const props = defineProps<{ groups: ShortcutGroup[]; placeholder?: string }>()

const controller = createShortcutList({
  groups: props.groups,
  placeholder: props.placeholder,
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.groups, (value) => controller.setGroups(value))
watch(() => props.placeholder, (value) => controller.setPlaceholder(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'shortcut-list', controller: controller, agent: {'actions':{'search':'Filter the shortcuts: pass the search text.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="shortcut-list" data-us="" ref="root">
    <input type="search" data-slot="shortcut-list-search" :placeholder="state.placeholder" :aria-label="state.placeholder" />
    <section v-for="g in state.groups" :key="g.id" data-slot="shortcut-list-group">
      <h3>{{ g.label }}</h3>
      <ul>
        <li v-for="it in g.items" :key="it.id" data-slot="shortcut-list-item" :style="{ '--i': it.i }">
          <span>{{ it.before }}<mark>{{ it.hit }}</mark>{{ it.after }}</span>
          <span data-slot="shortcut-list-keys">
            <kbd v-for="k in it.keys" :key="k.id" data-slot="kbd">{{ k.k }}</kbd>
          </span>
        </li>
      </ul>
    </section>
    <p v-if="state.none" data-slot="shortcut-list-empty">No shortcut matches “{{ state.q }}”.</p>
  </div>
</template>
