<script setup lang="ts">
// Generated from registry/podcast-episodes/podcast-episodes.spec.mjs: edit the spec, then run `pnpm generate`.
// A podcast’s episodes: the latest leads large, and playing one lights an equaliser on its cover while its progress bar runs.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPodcastEpisodes, type Episode } from '@uispace/core/blocks/podcast-episodes'

const props = defineProps<{ show: string; heading?: string; episodes: Episode[] }>()
const emit = defineEmits<{ play: [event: { id: string; playing: boolean }] }>()

const controller = createPodcastEpisodes({
  show: props.show,
  heading: props.heading,
  episodes: props.episodes,
  onPlay: (event) => emit('play', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.show, (value) => controller.setShow(value))
watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.episodes, (value) => controller.setEpisodes(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'podcast-episodes', controller: controller, agent: {'actions':{'toggle':'Play or pause an episode: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="podcast-episodes" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header data-slot="podcast-episodes-head">
      <p data-slot="block-eyebrow">{{ state.show }}</p>
      <h2>{{ state.heading }}</h2>
    </header>
    <article v-for="e in state.lead" :key="e.id" data-slot="podcast-episodes-lead" :data-playing="e.on ? '' : undefined" :style="{ '--hue': e.hue }">
      <div data-slot="podcast-episodes-cover">
        <img v-if="e.image" data-slot="podcast-episodes-image" alt="" draggable="false" decoding="async" :src="e.image" />
        <b>{{ e.number }}</b>
        <span data-slot="podcast-episodes-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      </div>
      <div data-slot="podcast-episodes-body">
        <small>{{ e.no }} · {{ e.date }}</small>
        <h3>{{ e.title }}</h3>
        <p>{{ e.text }}</p>
        <div data-slot="podcast-episodes-bar">
          <button type="button" data-slot="podcast-episodes-play" :aria-pressed="e.on ? 'true' : 'false'" :aria-label="e.label" @click="controller.toggle(e.id)"><i aria-hidden="true"></i></button>
          <span data-slot="podcast-episodes-progress" :style="{ '--pct': e.pct }"></span>
          <small>{{ e.time }}</small>
        </div>
      </div>
    </article>
    <ol data-slot="podcast-episodes-list">
      <li v-for="e in state.rest" :key="e.id" :data-playing="e.on ? '' : undefined" :style="{ '--hue': e.hue, '--i': e.i }">
        <div data-slot="podcast-episodes-thumb">
          <img v-if="e.image" data-slot="podcast-episodes-image" alt="" draggable="false" decoding="async" :src="e.image" />
          <b>{{ e.number }}</b>
          <span data-slot="podcast-episodes-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </div>
        <div data-slot="podcast-episodes-row">
          <b>{{ e.title }}</b>
          <small>{{ e.date }} · {{ e.time }}</small>
          <span data-slot="podcast-episodes-progress" :style="{ '--pct': e.pct }"></span>
        </div>
        <button type="button" data-slot="podcast-episodes-play" :aria-pressed="e.on ? 'true' : 'false'" :aria-label="e.label" @click="controller.toggle(e.id)"><i aria-hidden="true"></i></button>
      </li>
    </ol>
  </section>
</template>
