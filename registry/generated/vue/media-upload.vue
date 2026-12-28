<script setup lang="ts">
// Generated from registry/media-upload/media-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// Drop, paste or choose photos, films and papers. Each one shows at once, is checked and made smaller, goes up a few at a time, and can be put in order, edited, stopped or tried again.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createMediaUpload, type MediaFile, type SendFile } from '@uispace/core/media-upload'
import PhotoEditor from './photo-editor.vue'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ files?: MediaFile[]; send?: SendFile; accept?: string; maxMb?: number; maxFiles?: number; minSide?: number; shrinkTo?: number; layout?: 'grid' | 'list'; editable?: boolean; manual?: boolean; name?: string; prompt?: string; hint?: string }>(), { editable: undefined, manual: undefined })
const emit = defineEmits<{ filesChange: [event: { files: MediaFile[] }]; uploaded: [event: { file: MediaFile; result: unknown }] }>()

const controller = createMediaUpload({
  files: props.files,
  send: props.send,
  accept: props.accept,
  maxMb: props.maxMb,
  maxFiles: props.maxFiles,
  minSide: props.minSide,
  shrinkTo: props.shrinkTo,
  layout: props.layout,
  editable: props.editable,
  manual: props.manual,
  name: props.name,
  prompt: props.prompt,
  hint: props.hint,
  onChange: (event) => emit('filesChange', event),
  onUploaded: (event) => emit('uploaded', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.files, (value) => controller.setFiles(value))
watch(() => props.send, (value) => controller.setSend(value))
watch(() => props.accept, (value) => controller.setAccept(value))
watch(() => props.maxMb, (value) => controller.setMaxMb(value))
watch(() => props.maxFiles, (value) => controller.setMaxFiles(value))
watch(() => props.minSide, (value) => controller.setMinSide(value))
watch(() => props.shrinkTo, (value) => controller.setShrinkTo(value))
watch(() => props.layout, (value) => controller.setLayout(value))
watch(() => props.editable, (value) => controller.setEditable(value))
watch(() => props.manual, (value) => controller.setManual(value))
watch(() => props.name, (value) => controller.setName(value))
watch(() => props.prompt, (value) => controller.setPrompt(value))
watch(() => props.hint, (value) => controller.setHint(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'media-upload', controller: controller, agent: {'actions':{'start':'Send the files that are waiting.','remove':'Take a file out: pass its id.','retry':'Try a file that failed again: pass its id.','edit':'Open a photo in the editor: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="media-upload" data-us="" ref="root" :aria-label="state.prompt" :data-layout="state.layout" :data-over="state.over ? '' : undefined" :data-near="state.near ? '' : undefined" :data-some="state.some ? '' : undefined" :data-one="state.many ? undefined : ''">
    <input type="file" data-slot="media-upload-input" tabindex="-1" aria-hidden="true" :accept="state.accept || undefined" :multiple="state.many" />
    <input v-if="state.field" type="file" data-slot="media-upload-value" tabindex="-1" aria-hidden="true" :name="state.field" :multiple="state.many" />
    <button v-if="!state.full" type="button" data-slot="media-upload-browse" @click="controller.browse()">
      <span data-slot="media-upload-pile" aria-hidden="true">
        <i></i>
        <i></i>
        <i>
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
            <path d="M12 15V4"></path>
            <path d="m7.5 8.5 4.5-4.5 4.5 4.5"></path>
            <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"></path>
          </svg>
        </i>
      </span>
      <span data-slot="media-upload-words"><b>{{ state.prompt }}</b><small>{{ state.hint }}</small></span>
      <span data-slot="media-upload-choose" aria-hidden="true">Choose</span>
    </button>
    <ol v-if="state.some" data-slot="media-upload-files">
      <li v-for="f in state.files" :key="f.id" data-slot="media-upload-item" :data-id="f.id" :data-held="f.held ? '' : undefined">
        <div data-slot="media-upload-card" tabindex="0" role="group" :aria-label="f.said" :data-status="f.status" :data-movable="f.movable ? '' : undefined" :style="{ '--p': f.p }">
          <div data-slot="media-upload-picture">
            <img v-if="f.photo" alt="" draggable="false" decoding="async" :src="f.url" />
            <video v-if="f.film" preload="metadata" aria-hidden="true" :src="f.url"></video>
            <span v-if="!f.photo && !f.film" data-slot="media-upload-paper">{{ f.kind }}</span>
            <i v-if="f.film" data-slot="media-upload-film" aria-hidden="true">
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M7 4v16l13-8Z"></path></svg>
            </i>
            <svg v-if="f.busy" data-slot="media-upload-ring" viewBox="0 0 36 36" aria-hidden="true">
              <circle cx="18" cy="18" r="14"></circle>
              <circle cx="18" cy="18" r="14" pathLength="1"></circle>
            </svg>
            <i v-if="f.status === 'done'" data-slot="media-upload-tick" aria-hidden="true">
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="m5 12.5 4.5 4.5L19 7.5"></path></svg>
            </i>
          </div>
          <div data-slot="media-upload-about"><b>{{ f.name }}</b><small>{{ f.note }}</small></div>
          <div data-slot="media-upload-actions">
            <button v-if="f.canRetry" type="button" data-slot="media-upload-button" :aria-label="f.retryLabel" @click="controller.retry(f.id)">
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
                <path d="M21 3v5h-5"></path>
                <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
                <path d="M3 21v-5h5"></path>
              </svg>
            </button>
            <button v-if="f.canEdit" type="button" data-slot="media-upload-button" :aria-label="f.editLabel" @click="controller.edit(f.id)">
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
                <path d="M12 20h9"></path>
                <path d="M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"></path>
              </svg>
            </button>
            <button type="button" data-slot="media-upload-button" :aria-label="f.removeLabel" @click="controller.remove(f.id)">
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
            </button>
          </div>
        </div>
      </li>
    </ol>
    <button v-if="state.start" type="button" data-slot="button" data-variant="solid" @click="controller.start()">{{ state.start }}</button>
    <span data-slot="sr-only" role="status">{{ state.said }}</span>
    <div v-if="state.editing" data-slot="media-upload-editor" data-us="" role="dialog" aria-modal="true" :aria-label="state.editLabel">
      <PhotoEditor done-label="Use it" :image="state.editUrl" :alt="state.editName" :closable="true" :max-size="state.editSize" @save="controller.edited($event)" @dismiss="controller.closeEditor()" />
    </div>
  </section>
</template>
