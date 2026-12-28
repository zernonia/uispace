<script setup lang="ts">
// Generated from registry/image-annotator/image-annotator.spec.mjs: edit the spec, then run `pnpm generate`.
// Comments pinned to a picture: press anywhere to leave one, drag it to point better, answer, and settle it when it’s dealt with. For design reviews, repairs and proofs.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createImageAnnotator, type AnnotatorPin } from '@uispace/core/image-annotator'

import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/vue/popover'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ src: string; pins: AnnotatorPin[]; me: { name: string; image?: string }; alt?: string; readonly?: boolean }>(), { readonly: undefined })
const emit = defineEmits<{ change: [event: { pins: AnnotatorPin[]; pin: AnnotatorPin; action: 'add' | 'reply' | 'move' | 'resolve' | 'reopen' }] }>()

const controller = createImageAnnotator({
  src: props.src,
  pins: props.pins,
  me: props.me,
  alt: props.alt,
  readonly: props.readonly,
  onChange: (event) => emit('change', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.src, (value) => controller.setSrc(value))
watch(() => props.pins, (value) => controller.setPins(value))
watch(() => props.me, (value) => controller.setMe(value))
watch(() => props.alt, (value) => controller.setAlt(value))
watch(() => props.readonly, (value) => controller.setReadonly(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'image-annotator', controller: controller, agent: {'actions':{'setOpen':'Open or close a comment: pass its id, and true or false.','settle':'Mark a comment as dealt with, or open it again: pass its id.','toggleSettled':'Show or hide the settled ones.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="image-annotator" data-us="" ref="root" :aria-label="state.alt || 'Picture with comments'" :data-writable="state.writable ? '' : undefined">
    <div data-slot="image-annotator-photo">
      <img draggable="false" :src="state.src" :alt="state.alt" />
      <span v-for="p in state.pins" :key="p.id" data-slot="image-annotator-spot" :data-open="p.open ? '' : undefined" :data-resolved="p.resolved ? '' : undefined" :data-new="p.isNew ? '' : undefined" :data-moving="p.moving ? '' : undefined" :style="{ '--x': p.x, '--y': p.y }">
        <Popover :open="p.open" @open-change="($value: any) => controller.setOpen(p.id, $value)">
          <PopoverTrigger data-part="image-annotator-pin" :data-pin="p.id" :aria-label="p.label">
            <img v-if="p.face" alt="" draggable="false" decoding="async" :src="p.face" />
            <b aria-hidden="true">{{ p.n }}</b>
          </PopoverTrigger>
          <PopoverContent data-part="image-annotator-panel" data-us="" :data-pin="p.id" :aria-label="p.title" side="right" align="start">
            <header>
              <b>{{ p.title }}</b>
              <button v-if="!p.isNew && state.writable" type="button" @click="controller.settle(p.id)">{{ p.settle }}</button>
            </header>
            <div v-for="x in p.notes" :key="x.id" data-slot="image-annotator-note">
              <template v-if="x.image">
                <img alt="" draggable="false" decoding="async" :src="x.image" />
              </template>
              <template v-else>
                <i aria-hidden="true">{{ x.initial }}</i>
              </template>
              <div>
                <span><b>{{ x.author }}</b><small>{{ x.time }}</small></span>
                <p>{{ x.text }}</p>
              </div>
            </div>
            <div v-if="state.writable" data-slot="image-annotator-write">
              <textarea :placeholder="p.hint" :aria-label="p.hint"></textarea>
              <button type="button" data-slot="button" data-variant="solid" data-size="sm" @click="controller.send(p.id)">{{ p.send }}</button>
            </div>
          </PopoverContent>
        </Popover>
      </span>
    </div>
    <footer data-slot="image-annotator-foot">
      <span role="status">{{ state.count }}</span>
      <button v-if="state.done > 0" type="button" data-slot="image-annotator-link" :aria-pressed="state.settled ? 'true' : 'false'" @click="controller.toggleSettled()">{{ state.doneLabel }}</button>
      <button v-if="state.writable" type="button" data-slot="button" data-variant="outline" data-size="sm" @click="controller.add()">Add a comment</button>
    </footer>
  </section>
</template>
