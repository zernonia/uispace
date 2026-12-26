<script setup lang="ts">
// Generated from registry/photo-cropper/photo-cropper.spec.mjs: edit the spec, then run `pnpm generate`.
// Crop an image after react-easy-crop: drag the image under a fixed frame, zoom with the wheel, a pinch or the slider, turn it in quarter turns, pick an aspect, and get the crop in pixels.
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { createPhotoCropper, type CropArea, type CropAspect } from '@uispace/core/photo-cropper'

const props = defineProps<{ image: string; alt?: string; aspect?: number; aspects?: CropAspect[]; shape?: 'rect' | 'round'; maxZoom?: number }>()
const emit = defineEmits<{ cropChange: [event: { pixels: CropArea; percent: CropArea; zoom: number; rotation: number }] }>()

const controller = createPhotoCropper({
  image: props.image,
  alt: props.alt,
  aspect: props.aspect,
  aspects: props.aspects,
  shape: props.shape,
  maxZoom: props.maxZoom,
  onCropChange: (event) => emit('cropChange', event),
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const root = useTemplateRef<HTMLElement>('root')

watch(() => props.image, (value) => controller.setImage(value))
watch(() => props.alt, (value) => controller.setAlt(value))
watch(() => props.aspect, (value) => controller.setAspect(value))
watch(() => props.aspects, (value) => controller.setAspects(value))
watch(() => props.shape, (value) => controller.setShape(value))
watch(() => props.maxZoom, (value) => controller.setMaxZoom(value))
onMounted(() => {
  Reflect.set(root.value!, Symbol.for('uispace'), { name: 'photo-cropper', controller: controller, agent: {'actions':{'rotate':'Turn the image a quarter turn; pass degrees in multiples of 90 for more, or -90 to turn back.','reset':'Go back to the whole image, unturned.','getCrop':'Read the crop as it is.'}} })
  controller.mount(root.value!)
})
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
  <figure data-slot="photo-cropper" data-us="" ref="root" :data-moving="state.moving ? '' : undefined" :data-round="state.round ? '' : undefined" :data-ready="state.ready ? '' : undefined">
    <div data-slot="photo-cropper-stage" tabindex="0" role="group" aria-roledescription="image cropper" aria-label="Drag to move the image, arrow keys to nudge it, + and − to zoom, R to rotate" :style="{ '--fw': state.frame.w, '--fh': state.frame.h }">
      <img data-slot="photo-cropper-image" decoding="async" draggable="false" :src="state.image" :alt="state.alt" :style="{ '--w': state.media.w, '--h': state.media.h, '--x': state.media.x, '--y': state.media.y, '--zoom': state.media.zoom, '--scale': state.media.scale, '--rotate': state.media.rotate }" />
      <div data-slot="photo-cropper-frame" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <span v-if="state.size" data-slot="photo-cropper-size" aria-live="polite">{{ state.size }}</span>
    </div>
    <div data-slot="photo-cropper-bar">
      <div v-if="state.aspects.length" data-slot="photo-cropper-aspects" role="radiogroup" aria-label="Aspect">
        <button v-for="a in state.aspects" :key="a.id" type="button" role="radio" data-slot="photo-cropper-aspect" :aria-checked="a.on ? 'true' : 'false'" @click="controller.setAspect(a.value)">{{ a.label }}</button>
      </div>
      <label data-slot="photo-cropper-zoom-field">
        <span>{{ 'Zoom' }}</span>
        <input type="range" data-slot="photo-cropper-zoom" step="0.01" aria-label="Zoom" :min="state.zoomMin" :max="state.zoomMax" />
        <output>{{ state.zoomText }}</output>
      </label>
      <button type="button" data-slot="photo-cropper-button" aria-label="Rotate left" title="Rotate left" @click="controller.rotate(-90)">
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8"></path>
          <path d="M3 3v5h5"></path>
        </svg>
      </button>
      <button type="button" data-slot="photo-cropper-button" aria-label="Rotate right" title="Rotate right" @click="controller.rotate(90)">
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="M21 12a9 9 0 1 1-3-6.7L21 8"></path>
          <path d="M21 3v5h-5"></path>
        </svg>
      </button>
      <button type="button" data-slot="photo-cropper-button" aria-label="Reset" title="Reset" @click="controller.reset()">
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
          <path d="M21 3v5h-5"></path>
          <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
          <path d="M3 21v-5h5"></path>
        </svg>
      </button>
    </div>
  </figure>
</template>
