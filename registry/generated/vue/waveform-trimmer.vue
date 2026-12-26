<script setup lang="ts">
// Generated from registry/waveform-trimmer/waveform-trimmer.spec.mjs: edit the spec, then run `pnpm generate`.
// Trim a sound on its own waveform: pull two handles, keep the piece or cut it out, hear exactly that on a loop, and take it as a file.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createWaveformTrimmer, type TrimChange } from '@uispace/core/waveform-trimmer'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/vue/segmented-control'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ src: string | Blob; name?: string; start?: number; end?: number; cut?: boolean; loop?: boolean; minLength?: number }>(), { cut: undefined, loop: undefined })
const emit = defineEmits<{ change: [event: TrimChange]; save: [event: TrimChange & { file: Blob; name: string }] }>()

const controller = createWaveformTrimmer({
  src: props.src,
  name: props.name,
  start: props.start,
  end: props.end,
  cut: props.cut,
  loop: props.loop,
  minLength: props.minLength,
  onChange: (event) => emit('change', event),
  onSave: (event) => emit('save', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.src, (value) => controller.setSrc(value))
watch(() => props.name, (value) => controller.setName(value))
watch(() => props.start, (value) => controller.setStart(value))
watch(() => props.end, (value) => controller.setEnd(value))
watch(() => props.cut, (value) => controller.setCut(value))
watch(() => props.loop, (value) => controller.setLoop(value))
watch(() => props.minLength, (value) => controller.setMinLength(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'waveform-trimmer', controller: controller, agent: {'actions':{'trim':'Set both ends in seconds: pass the start and the end.','mode':'Pass \'keep\' to keep what is between the handles, or \'cut\' to take it out.','toggle':'Play or stop the result.','toggleLoop':'Loop the result, or play it once.','save':'Make the file: it arrives in the save event.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="waveform-trimmer" role="group" data-us="" ref="root" :aria-label="state.summary" :data-status="state.status" :data-cut="state.cut ? '' : undefined" :data-playing="state.playing ? '' : undefined" :data-holding="state.holding !== '' ? '' : undefined" :style="{ '--a': state.a, '--b': state.b }">
    <header data-slot="waveform-trimmer-head">
      <span><b>{{ state.name }}</b><small>{{ state.full }}</small></span>
      <SegmentedControl data-part="waveform-trimmer-modes" aria-label="What to do with the piece" :value="state.mode" @value-change="($value: any) => controller.mode($value)">
        <SegmentedControlIndicator></SegmentedControlIndicator>
        <SegmentedControlItem value="keep">Keep</SegmentedControlItem>
        <SegmentedControlItem value="cut">Cut out</SegmentedControlItem>
      </SegmentedControl>
    </header>
    <div data-slot="waveform-trimmer-track">
      <svg data-slot="waveform-trimmer-wave" viewBox="0 0 96 100" preserveAspectRatio="none" aria-hidden="true"><path :d="state.path"></path></svg>
      <svg data-slot="waveform-trimmer-wave" data-in="" viewBox="0 0 96 100" preserveAspectRatio="none" aria-hidden="true"><path :d="state.path"></path></svg>
      <div data-slot="waveform-trimmer-piece" aria-hidden="true"></div>
      <div data-slot="waveform-trimmer-handle" data-handle="start" role="slider" tabindex="0" aria-label="Start" aria-orientation="horizontal" :aria-valuenow="state.startNow" :aria-valuemin="0" :aria-valuemax="state.startMax" :aria-valuetext="state.startText" :data-held="state.holding === 'start' ? '' : undefined">
        <i aria-hidden="true"></i>
        <span aria-hidden="true">{{ state.start }}</span>
      </div>
      <div data-slot="waveform-trimmer-handle" data-handle="end" role="slider" tabindex="0" aria-label="End" aria-orientation="horizontal" :aria-valuenow="state.endNow" :aria-valuemin="state.endMin" :aria-valuemax="state.max" :aria-valuetext="state.endText" :data-held="state.holding === 'end' ? '' : undefined">
        <i aria-hidden="true"></i>
        <span aria-hidden="true">{{ state.end }}</span>
      </div>
      <div data-slot="waveform-trimmer-playhead" aria-hidden="true"></div>
      <p v-if="!state.ready" data-slot="waveform-trimmer-wait" role="status">{{ state.message }}</p>
    </div>
    <footer data-slot="waveform-trimmer-foot">
      <button type="button" data-slot="waveform-trimmer-play" :aria-label="state.playing ? 'Stop' : 'Play the result'" :disabled="!state.ready" @click="controller.toggle()">
        <template v-if="state.playing">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.500 4.500h7v7h-7z"></path></svg>
        </template>
        <template v-else>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.200v9.600L12.800 8Z"></path></svg>
        </template>
      </button>
      <button type="button" data-slot="waveform-trimmer-loop" aria-label="Loop" :aria-pressed="state.loop ? 'true' : 'false'" @click="controller.toggleLoop()">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 8.500V7a3 3 0 0 1 3-3h6.500"></path>
          <path d="m10.500 2 2 2-2 2"></path>
          <path d="M13 7.500V9a3 3 0 0 1-3 3H3.500"></path>
          <path d="m5.500 14-2-2 2-2"></path>
        </svg>
      </button>
      <span data-slot="waveform-trimmer-length"><small>Result</small><b>{{ state.length }}</b></span>
      <button type="button" data-slot="button" data-variant="solid" :disabled="!state.ready" @click="controller.save()">Save clip</button>
    </footer>
  </section>
</template>
