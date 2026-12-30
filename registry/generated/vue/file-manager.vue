<script setup lang="ts">
// Generated from registry/file-manager/file-manager.spec.mjs: edit the spec, then run `pnpm generate`.
// A file manager: the tree, details of the file picked, and an upload area whose files join an Uploads folder.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createFileManager, type FileNode, type SendFile } from '@uispace/core/blocks/file-manager'
import FileTree from './file-tree.vue'
import DataList from './data-list.vue'
import FileUpload from './file-upload.vue'

const props = defineProps<{ heading?: string; subheading?: string; files: FileNode[]; send?: SendFile }>()
const emit = defineEmits<{ add: [event: { file: File }]; upload: [event: { name: string; file: File; result: unknown }]; open: [event: { id: string; path: string }] }>()

const controller = createFileManager({
  heading: props.heading,
  subheading: props.subheading,
  files: props.files,
  send: props.send,
  onAdd: (event) => emit('add', event),
  onUpload: (event) => emit('upload', event),
  onOpen: (event) => emit('open', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.files, (value) => controller.setFiles(value))
watch(() => props.send, (value) => controller.setSend(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'file-manager', controller: controller, agent: {'actions':{'select':'Show a file’s details: pass its id and its path.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="file-manager" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="file-manager-grid">
      <article data-slot="block-panel" data-panel="files">
        <header data-slot="block-panel-head">
          <h3>Files</h3>
          <span data-slot="block-note">{{ state.count }}</span>
        </header>
        <FileTree :items="state.files" @select="controller.select($event.id, $event.path)" />
      </article>
      <div data-slot="file-manager-side">
        <article data-slot="block-panel" data-panel="details">
          <header data-slot="block-panel-head"><h3>Details</h3></header>
          <template v-if="state.picked">
            <DataList :items="state.details" />
          </template>
          <template v-else>
            <p data-slot="block-note">Pick a file to see its details.</p>
          </template>
        </article>
        <article data-slot="block-panel" data-panel="upload">
          <header data-slot="block-panel-head"><h3>Upload</h3></header>
          <FileUpload hint="Anything up to 10 MB" :send="state.send" @add="controller.added($event.file)" @upload="controller.upload($event)" />
        </article>
      </div>
    </div>
  </section>
</template>
