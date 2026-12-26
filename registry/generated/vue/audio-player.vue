<script setup lang="ts">
// Generated from registry/audio-player/audio-player.spec.mjs: edit the spec, then run `pnpm generate`.
// Play and pause, a waveform you click or drag to seek that fills as it plays, and the time.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createAudioPlayer } from '@uispace/core/audio-player'

const props = defineProps<{ src: string; track?: string }>()
const emit = defineEmits<{ playChange: [event: { playing: boolean }] }>()

const controller = createAudioPlayer({
  src: props.src,
  track: props.track,
  onPlayChange: (event) => emit('playChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.src, (value) => controller.setSrc(value))
watch(() => props.track, (value) => controller.setTrack(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'audio-player', controller: controller, agent: {'actions':{'toggle':'Play or pause.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="audio-player" data-us="" ref="root" :data-playing="state.playing ? '' : undefined">
    <button type="button" data-slot="audio-player-toggle" :aria-label="state.playing ? 'Pause' : 'Play'" @click="controller.toggle()">
      <span data-slot="audio-player-icon" aria-hidden="true"></span>
    </button>
    <div data-slot="audio-player-body">
      <div data-slot="audio-player-wave" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" :aria-label="state.label" :aria-valuenow="state.valueNow" :aria-valuetext="state.valueText" :style="{ '--n': state.bars.length }">
        <i v-for="bar in state.bars" :key="bar.id" data-slot="audio-player-bar" :style="{ '--h': bar.h + '%', '--i': bar.id }"></i>
      </div>
      <div data-slot="audio-player-time">
        <span>{{ state.time }}</span>
        <span>{{ state.duration }}</span>
      </div>
    </div>
  </div>
</template>
