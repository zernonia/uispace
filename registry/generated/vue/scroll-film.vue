<script setup lang="ts">
// Generated from registry/scroll-film/scroll-film.spec.mjs: edit the spec, then run `pnpm generate`.
// A product film played by scrolling: it turns, comes apart and goes back together frame by frame, with a line of text for each part.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createScrollFilm, type FilmCaption, type FilmDraw } from '@uispace/core/scroll-film'

const props = defineProps<{ frames?: string[]; draw?: FilmDraw; captions?: FilmCaption[]; screens?: number; label?: string }>()
const emit = defineEmits<{ progress: [event: { progress: number }] }>()

const controller = createScrollFilm({
  frames: props.frames,
  draw: props.draw,
  captions: props.captions,
  screens: props.screens,
  label: props.label,
  onProgress: (event) => emit('progress', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.frames, (value) => controller.setFrames(value))
watch(() => props.draw, (value) => controller.setDraw(value))
watch(() => props.captions, (value) => controller.setCaptions(value))
watch(() => props.screens, (value) => controller.setScreens(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'scroll-film', controller: controller, agent: {'actions':[]} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="scroll-film" data-us="" ref="root" :style="{ '--screens': state.tall }">
    <div data-slot="scroll-film-stage">
      <canvas data-slot="scroll-film-canvas" role="img" :aria-label="state.label"></canvas>
      <div data-slot="scroll-film-captions">
        <div v-for="c in state.captions" :key="c.id" data-slot="scroll-film-caption" :data-on="c.on ? '' : undefined"><b>{{ c.title }}</b><p v-if="c.text">{{ c.text }}</p></div>
      </div>
    </div>
  </section>
</template>
