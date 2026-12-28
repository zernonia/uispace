<script setup lang="ts">
// Generated from registry/gradient-editor/gradient-editor.spec.mjs: edit the spec, then run `pnpm generate`.
// Build a gradient by hand: press the strip for a new colour, slide the stops, turn the line on the picture itself, and copy the CSS.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createGradientEditor, type GradientValue } from '@uispace/core/gradient-editor'
import NumberScrubber from './number-scrubber.vue'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/vue/segmented-control'

const props = defineProps<{ value?: GradientValue; label?: string }>()
const emit = defineEmits<{ change: [event: GradientValue & { css: string }] }>()

const controller = createGradientEditor({
  value: props.value,
  label: props.label,
  onChange: (event) => emit('change', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.value, (value) => controller.setValue(value))
watch(() => props.label, (value) => controller.setLabel(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'gradient-editor', controller: controller, agent: {'actions':{'kind':'Pass \'linear\', \'radial\' or \'conic\'.','turn':'Set the angle in degrees.','flip':'Put the colours in the other order.','toggleSmooth':'Mix the colours in oklab, or plainly.','copy':'Copy the CSS.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="gradient-editor" data-us="" ref="root" :aria-label="state.label" :data-kind="state.kind">
    <div data-slot="gradient-editor-view" :style="{ '--paint': state.css }">
      <button v-if="state.turns" type="button" data-slot="gradient-editor-knob" role="slider" aria-label="Angle" aria-valuemin="0" aria-valuemax="359" :aria-valuenow="state.angle" :aria-valuetext="state.angle + ' degrees'" :style="{ '--x': state.kx, '--y': state.ky }"></button>
    </div>
    <div data-slot="gradient-editor-strip" role="group" aria-label="Colours. Press between two to add one" :style="{ '--paint': state.strip }">
      <button v-for="x in state.stops" :key="x.id" type="button" data-slot="gradient-editor-stop" role="slider" aria-label="Colour stop" aria-valuemin="0" aria-valuemax="100" :data-stop="x.id" :aria-valuenow="x.now" :aria-valuetext="x.said" :data-picked="x.picked ? '' : undefined" :data-away="x.away ? '' : undefined" :style="{ '--x': x.x, '--c': x.color }"></button>
    </div>
    <div data-slot="gradient-editor-row">
      <span data-slot="gradient-editor-swatch">
        <input data-slot="gradient-editor-color" type="color" aria-label="Colour of this stop" />
        <input data-slot="gradient-editor-hex" type="text" aria-label="Hex" autocomplete="off" maxlength="7" />
      </span>
      <NumberScrubber label="At" unit="%" :value="state.at" :min="0" :max="100" @valueChange="controller.place($event.value)" />
      <button type="button" data-slot="button" data-variant="outline" data-size="sm" :disabled="!state.canRemove" @click="controller.remove()">Remove</button>
    </div>
    <div data-slot="gradient-editor-row">
      <SegmentedControl data-part="gradient-editor-kinds" aria-label="Kind of gradient" :value="state.kind" @value-change="($value: any) => controller.kind($value)">
        <SegmentedControlIndicator></SegmentedControlIndicator>
        <SegmentedControlItem value="linear">Linear</SegmentedControlItem>
        <SegmentedControlItem value="radial">Radial</SegmentedControlItem>
        <SegmentedControlItem value="conic">Conic</SegmentedControlItem>
      </SegmentedControl>
      <template v-if="state.turns">
        <NumberScrubber label="Angle" unit="°" :value="state.angle" :min="0" :max="360" @valueChange="controller.turn($event.value)" />
      </template>
    </div>
    <footer data-slot="gradient-editor-foot">
      <button type="button" data-slot="button" data-variant="outline" data-size="sm" @click="controller.flip()">Flip</button>
      <button type="button" data-slot="button" data-variant="outline" data-size="sm" :aria-pressed="state.smooth ? 'true' : 'false'" @click="controller.toggleSmooth()">Smooth</button>
      <button type="button" data-slot="button" data-variant="solid" data-size="sm" @click="controller.copy()">{{ state.copyLabel }}</button>
    </footer>
  </section>
</template>
