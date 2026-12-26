<script setup lang="ts">
// Generated from registry/blossom-picker/blossom-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// A colour picker that opens like a flower: pick a petal, then shade it lighter or darker on the arc beside it.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createBlossomPicker } from '@uispace/core/blossom-picker'

// Vue turns a missing boolean into false; undefined keeps the controller's default.
const props = withDefaults(defineProps<{ hues?: number[]; pastels?: number[]; selected?: number; shade?: number; closed?: boolean }>(), { closed: undefined })
const emit = defineEmits<{ change: [event: { color: string; hex: string; index: number; shade: number }]; openChange: [event: { open: boolean }] }>()

const controller = createBlossomPicker({
  hues: props.hues,
  pastels: props.pastels,
  selected: props.selected,
  shade: props.shade,
  closed: props.closed,
  onChange: (event) => emit('change', event),
  onOpenChange: (event) => emit('openChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.hues, (value) => controller.setHues(value))
watch(() => props.pastels, (value) => controller.setPastels(value))
watch(() => props.selected, (value) => controller.setSelected(value))
watch(() => props.shade, (value) => controller.setShade(value))
watch(() => props.closed, (value) => controller.setClosed(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'blossom-picker', controller: controller, agent: {'actions':{'pick':'Pick a colour by its petal index (outer petals first).','shadeTo':'Set the shade from 0 (lightest) to 100 (darkest).','toggle':'Fold the petals shut or open them: pass true to open, false to close, nothing to switch.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="blossom-picker" data-us="" ref="root" :data-closed="state.open ? undefined : ''" :style="{ '--blossom': state.color, '--blossom-base': state.base, '--blossom-light': state.light, '--blossom-dark': state.dark, '--blossom-thumb': state.thumb }">
    <div data-slot="blossom-picker-flower" role="radiogroup" aria-label="Colour">
      <button v-for="x in state.petals" :key="x.id" type="button" data-slot="blossom-picker-petal" role="radio" :aria-hidden="state.open ? undefined : 'true'" :data-ring="x.ring" :aria-checked="x.on ? 'true' : 'false'" :aria-label="x.label" :title="x.label" :tabindex="x.tab" @click="controller.pick(x.i)" :style="{ '--angle': x.angle, '--petal': x.color, '--din': x.din, '--dout': x.dout }"></button>
    </div>
    <button type="button" data-slot="blossom-picker-center" :aria-expanded="state.open ? 'true' : 'false'" :aria-label="state.toggleLabel" @click="controller.toggle()"></button>
    <div data-slot="blossom-picker-arc">
      <span data-slot="blossom-picker-thumb" role="slider" aria-label="Shade" aria-valuemin="0" aria-valuemax="100" aria-orientation="vertical" :tabindex="state.open ? 0 : -1" :aria-hidden="state.open ? undefined : 'true'" :aria-valuenow="state.shade" :aria-valuetext="state.shadeText"></span>
    </div>
    <output data-slot="blossom-picker-value" aria-live="polite">
      <span aria-hidden="true"></span>
      <b>{{ state.hex }}</b>
      <small>{{ state.name }} · {{ state.shadeText }}</small>
    </output>
  </div>
</template>
