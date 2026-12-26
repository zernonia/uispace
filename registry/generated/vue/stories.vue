<script setup lang="ts">
// Generated from registry/stories/stories.spec.mjs: edit the spec, then run `pnpm generate`.
// Pictures that move on by themselves, with a bar for each: tap a side to step, hold to stop the clock, swipe down to put them away.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createStories, type Story } from '@uispace/core/stories'

const props = defineProps<{ items: Story[]; index?: number; seconds?: number; author?: string; avatar?: string; time?: string }>()
const emit = defineEmits<{ change: [event: { index: number; item: Story }]; close: [event: { swiped: boolean }]; end: [event: object] }>()

const controller = createStories({
  items: props.items,
  index: props.index,
  seconds: props.seconds,
  author: props.author,
  avatar: props.avatar,
  time: props.time,
  onChange: (event) => emit('change', event),
  onClose: (event) => emit('close', event),
  onEnd: (event) => emit('end', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.items, (value) => controller.setItems(value))
watch(() => props.index, (value) => controller.setIndex(value))
watch(() => props.seconds, (value) => controller.setSeconds(value))
watch(() => props.author, (value) => controller.setAuthor(value))
watch(() => props.avatar, (value) => controller.setAvatar(value))
watch(() => props.time, (value) => controller.setTime(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'stories', controller: controller, agent: {'actions':{'go':'Show a story: pass its index.','pause':'Pause, or play on.','close':'Put the stories away.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="stories" tabindex="0" role="group" aria-roledescription="carousel" aria-label="Stories" data-us="" ref="root" :data-paused="state.paused ? '' : undefined">
    <div data-slot="stories-stage">
      <figure v-for="x in state.items" :key="x.id" data-slot="stories-item" :data-on="x.on ? '' : undefined" :aria-hidden="x.on ? undefined : 'true'">
        <img v-if="x.near" draggable="false" decoding="async" :src="x.image" :alt="x.alt" />
      </figure>
      <div data-slot="stories-bars" aria-hidden="true">
        <span v-for="b in state.items" :key="b.id" :data-state="b.on ? 'on' : b.seen ? 'seen' : 'next'"><i></i></span>
      </div>
      <header data-slot="stories-head">
        <img v-if="state.avatar" alt="" width="32" height="32" decoding="async" :src="state.avatar" />
        <span><b>{{ state.author }}</b><small>{{ state.time }}</small></span>
        <button type="button" data-slot="stories-pause" :aria-label="state.paused ? 'Play' : 'Pause'" @click="controller.pause()"></button>
        <button type="button" data-slot="stories-close" aria-label="Close" @click="controller.close()"></button>
      </header>
      <div data-slot="stories-words" aria-live="polite">
        <span data-slot="sr-only">{{ state.label }}</span>
        <b v-if="state.title">{{ state.title }}</b>
        <p v-if="state.text">{{ state.text }}</p>
      </div>
    </div>
  </section>
</template>
