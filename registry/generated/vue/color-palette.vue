<script setup lang="ts">
// Generated from registry/color-palette/color-palette.spec.mjs: edit the spec, then run `pnpm generate`.
// A colour palette whose swatches widen under the pointer to show their name and value, copied with a click.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createColorPalette, type Swatch } from '@uispace/core/color-palette'

const props = defineProps<{ colors: Swatch[]; heading?: string }>()
const emit = defineEmits<{ copy: [event: { value: string }] }>()

const controller = createColorPalette({
  colors: props.colors,
  heading: props.heading,
  onCopy: (event) => emit('copy', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.colors, (value) => controller.setColors(value))
watch(() => props.heading, (value) => controller.setHeading(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'color-palette', controller: controller, agent: {'actions':{'copy':'Copy a swatch’s value: pass the value as shown.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <div data-slot="color-palette" data-us="" ref="root">
    <p v-if="state.heading" data-slot="color-palette-title">{{ state.heading }}</p>
    <div data-slot="color-palette-swatches">
      <button v-for="c in state.swatches" :key="c.id" type="button" data-slot="color-palette-swatch" :aria-label="c.label" :data-copied="c.copied ? '' : undefined" @click="controller.copy(c.value)" :style="{ '--swatch': c.value, '--i': c.i }">
        <span data-slot="color-palette-name"><b>{{ c.name }}</b><small>{{ c.note }}</small></span>
      </button>
    </div>
  </div>
</template>
