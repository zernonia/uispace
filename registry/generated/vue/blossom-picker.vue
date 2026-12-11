<script setup lang="ts">
// Generated from registry/blossom-picker/blossom-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// A colour picker that opens like a flower: pick a petal, then shade it lighter or darker on the arc beside it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createBlossomPicker } from '@uiverse/core/blossom-picker'

const props = defineProps<{ hues?: number[]; pastels?: number[]; selected?: number; shade?: number }>()
const emit = defineEmits<{ change: [event: { color: string; hex: string; index: number; shade: number }] }>()

const controller = createBlossomPicker({
  hues: props.hues,
  pastels: props.pastels,
  selected: props.selected,
  shade: props.shade,
  onChange: (event) => emit('change', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.hues, (value) => controller.setHues(value))
watch(() => props.pastels, (value) => controller.setPastels(value))
watch(() => props.selected, (value) => controller.setSelected(value))
watch(() => props.shade, (value) => controller.setShade(value))
onMounted(() => controller.mount(root.value!))
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="blossom-picker" ref="root" :style="{ '--blossom': state.color, '--blossom-base': state.base, '--blossom-light': state.light, '--blossom-dark': state.dark, '--blossom-thumb': state.thumb }">
    <div data-slot="blossom-picker-flower" role="radiogroup" aria-label="Colour">
      <button v-for="x in state.petals" :key="x.id" type="button" data-slot="blossom-picker-petal" role="radio" :data-ring="x.ring" :aria-checked="x.on ? 'true' : 'false'" :aria-label="x.label" :title="x.label" :tabindex="x.tab" @click="controller.pick(x.i)" :style="{ '--angle': x.angle, '--petal': x.color }"></button>
      <span data-slot="blossom-picker-center" aria-hidden="true"></span>
    </div>
    <div data-slot="blossom-picker-arc">
      <span data-slot="blossom-picker-thumb" role="slider" tabindex="0" aria-label="Shade" aria-valuemin="0" aria-valuemax="100" aria-orientation="vertical" :aria-valuenow="state.shade" :aria-valuetext="state.shadeText"></span>
    </div>
    <output data-slot="blossom-picker-value" aria-live="polite">
      <span aria-hidden="true"></span>
      <b>{{ state.hex }}</b>
      <small>{{ state.name }} · {{ state.shadeText }}</small>
    </output>
  </div>
</template>
