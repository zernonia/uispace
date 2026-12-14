<script setup lang="ts">
// Generated from registry/reaction-bar/reaction-bar.spec.mjs: edit the spec, then run `pnpm generate`.
// Emoji reactions: pills with counts that pop when you add yours, and a picker that springs open to add a new one.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createReactionBar, type Reaction } from '@uispace/core/reaction-bar'

const props = defineProps<{ reactions: Reaction[]; palette?: { emoji: string; label: string }[] }>()
const emit = defineEmits<{ react: [event: { emoji: string; on: boolean }] }>()

const controller = createReactionBar({
  reactions: props.reactions,
  palette: props.palette,
  onReact: (event) => emit('react', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.reactions, (value) => controller.setReactions(value))
watch(() => props.palette, (value) => controller.setPalette(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'reaction-bar', controller: controller, agent: {'actions':{'toggle':'Add your reaction, or take it back: pass the emoji.','pick':'Add a new reaction: pass the emoji and its name.','picker':'Open the emoji picker, or close it.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="reaction-bar" role="group" aria-label="Reactions" ref="root">
    <button v-for="r in state.pills" :key="r.emoji" type="button" data-slot="reaction-bar-pill" :aria-pressed="r.on ? 'true' : 'false'" :aria-label="r.aria" :data-bump="r.bump ? '' : undefined" @click="controller.toggle(r.emoji)">
      <span aria-hidden="true">{{ r.emoji }}</span>
      <b aria-hidden="true">{{ r.count }}</b>
    </button>
    <span data-slot="reaction-bar-add">
      <button type="button" data-slot="reaction-bar-more" aria-label="Add a reaction" :aria-expanded="state.open ? 'true' : 'false'" @click="controller.picker()">+</button>
      <span v-if="state.open" data-slot="reaction-bar-picker" role="group" aria-label="Pick a reaction">
        <button v-for="x in state.palette" :key="x.emoji" type="button" :aria-label="x.label" @click="controller.pick(x.emoji, x.label)" :style="{ '--i': x.i }">{{ x.emoji }}</button>
      </span>
    </span>
  </div>
</template>
