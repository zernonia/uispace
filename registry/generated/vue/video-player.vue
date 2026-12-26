<script setup lang="ts">
// Generated from registry/video-player/video-player.spec.mjs: edit the spec, then run `pnpm generate`.
// A video player with its own controls: a big play button that shrinks away, a scrubber to click or drag, time, mute and full screen.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createVideoPlayer } from '@uispace/core/video-player'

const props = defineProps<{ src?: string; poster?: string; caption?: string; captions?: string; captionsLang?: string; duration?: number }>()
const emit = defineEmits<{ playChange: [event: { playing: boolean }] }>()

const controller = createVideoPlayer({
  src: props.src,
  poster: props.poster,
  caption: props.caption,
  captions: props.captions,
  captionsLang: props.captionsLang,
  duration: props.duration,
  onPlayChange: (event) => emit('playChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.src, (value) => controller.setSrc(value))
watch(() => props.poster, (value) => controller.setPoster(value))
watch(() => props.caption, (value) => controller.setCaption(value))
watch(() => props.captions, (value) => controller.setCaptions(value))
watch(() => props.captionsLang, (value) => controller.setCaptionsLang(value))
watch(() => props.duration, (value) => controller.setDuration(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'video-player', controller: controller, agent: {'actions':{'toggle':'Play or pause.','mute':'Mute, or unmute.','fullscreen':'Go full screen, or leave it.','seek':'Jump to a time: pass seconds from the start.','skip':'Skip forward or back: pass seconds, negative to go back.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="video-player" data-us="" ref="root" :data-playing="state.playing ? '' : undefined" :data-started="state.started ? '' : undefined">
    <template v-if="state.hasSrc">
      <video data-slot="video-player-video" preload="metadata" :src="state.src" :poster="state.poster">
        <track v-if="state.captions" kind="captions" label="Captions" :src="state.captions" :srclang="state.captionsLang" :default="true" />
      </video>
    </template>
    <template v-else>
      <div data-slot="video-player-stand-in" aria-hidden="true"><i></i><i></i><i></i></div>
    </template>
    <figcaption v-if="state.caption" data-slot="video-player-caption">{{ state.caption }}</figcaption>
    <button type="button" data-slot="video-player-big" :aria-label="state.label" @click="controller.toggle()"></button>
    <div data-slot="video-player-controls">
      <button type="button" data-slot="video-player-play" :aria-label="state.label" @click="controller.toggle()"></button>
      <div data-slot="video-player-scrubber" role="slider" tabindex="0" aria-label="Seek" aria-valuemin="0" :aria-valuemax="state.max" :aria-valuenow="state.value" :aria-valuetext="state.valueText" :style="{ '--progress': state.progress }"><span data-slot="video-player-thumb"></span></div>
      <span data-slot="video-player-time">{{ state.now }} / {{ state.total }}</span>
      <button type="button" data-slot="video-player-mute" :aria-label="state.muteLabel" :aria-pressed="state.muted ? 'true' : 'false'" @click="controller.mute()"></button>
      <button type="button" data-slot="video-player-full" aria-label="Full screen" @click="controller.fullscreen()"></button>
    </div>
  </figure>
</template>
