<script setup lang="ts">
// Generated from registry/dev-explorer/dev-explorer.spec.mjs: edit the spec, then run `pnpm generate`.
// A code explorer: a file tree beside the open file, with its path as a breadcrumb.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createDevExplorer, type FileNode } from '@uispace/core/blocks/dev-explorer'
import FileTree from './file-tree.vue'
import Breadcrumb from './breadcrumb.vue'
import CodeBlock from './code-block.vue'

const props = defineProps<{ heading?: string; subheading?: string; files: FileNode[]; contents: Record<string, string>; open?: string }>()
const emit = defineEmits<{ select: [event: { id: string; path: string }] }>()

const controller = createDevExplorer({
  heading: props.heading,
  subheading: props.subheading,
  files: props.files,
  contents: props.contents,
  open: props.open,
  onSelect: (event) => emit('select', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.files, (value) => controller.setFiles(value))
watch(() => props.contents, (value) => controller.setContents(value))
watch(() => props.open, (value) => controller.setOpen(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'dev-explorer', controller: controller, agent: {'actions':{'select':'Open a file: pass its id and its path.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="dev-explorer" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="dev-explorer-grid">
      <article data-slot="block-panel" data-panel="files">
        <header data-slot="block-panel-head"><h3>Files</h3></header>
        <FileTree :items="state.files" @select="controller.select($event.id, $event.path)" />
      </article>
      <article data-slot="block-panel" data-panel="code">
        <header data-slot="block-panel-head"><h3>{{ state.filename }}</h3></header>
        <Breadcrumb :items="state.crumbs" />
        <CodeBlock :code="state.code" :filename="state.filename" />
      </article>
    </div>
  </section>
</template>
