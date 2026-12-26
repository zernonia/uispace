<script setup lang="ts">
// Generated from registry/file-tree/file-tree.spec.mjs: edit the spec, then run `pnpm generate`.
// Folders and files; folders open with a smooth reveal, arrow keys move and open, Enter picks a file.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFileTree, type FileNode } from '@uispace/core/file-tree'

const props = defineProps<{ items: FileNode[] }>()
const emit = defineEmits<{ select: [event: { id: string; path: string }] }>()

const controller = createFileTree({
  items: props.items,
  onSelect: (event) => emit('select', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'file-tree', controller: controller, agent: {'actions':{'choose':'Pick a file: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div role="tree" aria-label="Files" data-slot="file-tree" data-us="" ref="root">
    <button v-for="row in state.rows" :key="row.id" type="button" role="treeitem" data-slot="file-tree-row" :data-id="row.id" :data-kind="row.folder ? 'folder' : 'file'" :data-ext="row.ext" :aria-expanded="row.folder ? (row.open ? 'true' : 'false') : undefined" :aria-selected="row.selected ? 'true' : 'false'" :tabindex="row.tabindex" @click="controller.choose(row.id)" :style="{ '--depth': row.depth }">
      <span data-slot="file-tree-icon" aria-hidden="true"></span>
      <span data-slot="file-tree-name">{{ row.name }}</span>
    </button>
  </div>
</template>
