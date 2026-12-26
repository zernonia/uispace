<script setup lang="ts">
// Generated from registry/color-studio/color-studio.spec.mjs: edit the spec, then run `pnpm generate`.
// A colour studio: pick and shade a colour on the blossom, add it to the palette, copy any swatch.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createColorStudio, type Swatch } from '@uispace/core/blocks/color-studio'
import BlossomPicker from './blossom-picker.vue'
import ColorPalette from './color-palette.vue'

const props = defineProps<{ heading?: string; subheading?: string; colors?: Swatch[]; max?: number }>()
const emit = defineEmits<{ add: [event: { value: string }] }>()

const controller = createColorStudio({
  heading: props.heading,
  subheading: props.subheading,
  colors: props.colors,
  max: props.max,
  onAdd: (event) => emit('add', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.heading, (value) => controller.setHeading(value))
watch(() => props.subheading, (value) => controller.setSubheading(value))
watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.max, (value) => controller.setMax(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'color-studio', controller: controller, agent: {'actions':{'pick':'Set the colour: pass a hex like #3b82f6.','add':'Add the current colour to the palette.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <section data-slot="color-studio" data-block="" data-us="" ref="root" :data-visible="state.visible ? '' : undefined">
    <header v-if="state.heading" data-slot="block-head"><h2>{{ state.heading }}</h2><p>{{ state.subheading }}</p></header>
    <div data-slot="color-studio-grid">
      <article data-slot="block-panel" data-panel="pick">
        <header data-slot="block-panel-head"><h3>Pick a colour</h3></header>
        <BlossomPicker @change="controller.pick($event.hex)" />
        <button type="button" data-slot="button" :disabled="!state.canAdd" @click="controller.add()" :style="{ '--swatch': state.hex }"><i aria-hidden="true"></i>{{ state.addLabel }}</button>
      </article>
      <ColorPalette :colors="state.swatches" :heading="state.paletteHeading" />
    </div>
  </section>
</template>
