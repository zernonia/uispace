<script setup lang="ts">
// Generated from registry/collab-doc/collab-doc.spec.mjs: edit the spec, then run `pnpm generate`.
// A shared document: rename it in place (it saves), see who is editing, react, and read the comments beside it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createCollabDoc, type Avatar, type Reaction, type ThreadComment } from '@uispace/core/blocks/collab-doc'
import Editable from './editable.vue'
import Status from './status.vue'
import AvatarStack from './avatar-stack.vue'
import ReactionBar from './reaction-bar.vue'
import CommentThread from './comment-thread.vue'

const props = defineProps<{ heading?: string; subheading?: string; title: string; editors: Avatar[]; reactions: Reaction[]; comments: ThreadComment[]; body?: string[] }>()
const emit = defineEmits<{ rename: [event: { title: string }] }>()

const controller = createCollabDoc({
  heading: props.heading,
  subheading: props.subheading,
  title: props.title,
  editors: props.editors,
  reactions: props.reactions,
  comments: props.comments,
  body: props.body,
  onRename: (event) => emit('rename', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.title, (value) => controller.setTitle(value))
watch(() => props.editors, (value) => controller.setEditors(value))
watch(() => props.reactions, (value) => controller.setReactions(value))
watch(() => props.comments, (value) => controller.setComments(value))
watch(() => props.body, (value) => controller.setBody(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'collab-doc', controller: controller, agent: {'actions':{'rename':'Rename the document: pass the new title.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="collab-doc" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="collab-doc-grid">
      <article data-slot="collab-doc-page">
        <header>
          <Editable :value="state.title" @valueChange="controller.rename($event.value)" />
          <div>
            <Status :status="state.status" :label="state.statusLabel" />
            <AvatarStack :items="state.editors" :max="4" />
          </div>
        </header>
        <p v-for="b in state.body" :key="b.id">{{ b.t }}</p>
        <footer><ReactionBar :reactions="state.reactions" /></footer>
      </article>
      <CommentThread :comments="state.comments" />
    </div>
  </section>
</template>
