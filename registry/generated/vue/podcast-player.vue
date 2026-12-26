<script setup lang="ts">
// Generated from registry/podcast-player/podcast-player.spec.mjs: edit the spec, then run `pnpm generate`.
// A podcast player: the episode playing with its art and player, and the episodes to pick from.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPodcastPlayer, type PlayerEpisode } from '@uispace/core/blocks/podcast-player'
import AudioPlayer from './audio-player.vue'

const props = defineProps<{ heading?: string; subheading?: string; show: string; src: string; episodes: PlayerEpisode[]; current?: string }>()
const emit = defineEmits<{ pick: [event: { id: string }] }>()

const controller = createPodcastPlayer({
  heading: props.heading,
  subheading: props.subheading,
  show: props.show,
  src: props.src,
  episodes: props.episodes,
  current: props.current,
  onPick: (event) => emit('pick', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.show, (value) => controller.setShow(value))
watch(() => props.src, (value) => controller.setSrc(value))
watch(() => props.episodes, (value) => controller.setEpisodes(value))
watch(() => props.current, (value) => controller.setCurrent(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'podcast-player', controller: controller, agent: {'actions':{'pick':'Play another episode: pass its id.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="podcast-player" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="podcast-player-grid" :data-playing="state.playing ? '' : undefined">
      <div data-slot="podcast-player-now">
        <div data-slot="podcast-player-art" aria-hidden="true">
          <img v-if="state.image" alt="" decoding="async" :src="state.image" />
          <i></i>
          <i></i>
          <i></i>
        </div>
        <p>
          <small>{{ state.show }} · {{ state.number }}</small>
          <b>{{ state.title }}</b>
        </p>
        <AudioPlayer :src="state.src" :track="state.track" @playChange="controller.playing($event.playing)" />
      </div>
      <ol data-slot="podcast-player-list">
        <li v-for="e in state.list" :key="e.id">
          <button type="button" :aria-current="e.on ? 'true' : undefined" @click="controller.pick(e.id)">
            <span aria-hidden="true">{{ e.number }}</span>
            <span data-slot="sr-only">{{ e.label }}</span>
            <span aria-hidden="true"><b>{{ e.title }}</b><small>{{ e.meta }}</small></span>
          </button>
        </li>
      </ol>
    </div>
  </section>
</template>
