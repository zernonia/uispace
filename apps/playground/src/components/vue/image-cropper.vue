<script setup lang="ts">
import { ref } from "vue"
import {
  ImageCropper,
  ImageCropperFlip,
  ImageCropperGrid,
  ImageCropperHandle,
  ImageCropperImage,
  ImageCropperSelection,
  ImageCropperViewport,
} from "@ui-sdk/vue/image-cropper"

const photo = "/demo/fuji.jpg"

const ratios = [
  { label: "Free", value: undefined },
  { label: "Square", value: 1 },
  { label: "Wide", value: 16 / 9 },
]

const handles = ["nw", "n", "ne", "e", "se", "s", "sw", "w"] as const

const aspectRatio = ref<number>()
</script>

<template>
  <div data-slot="stack">
    <div data-slot="controls">
      <button
        v-for="ratio in ratios"
        :key="ratio.label"
        type="button"
        :aria-pressed="aspectRatio === ratio.value"
        @click="aspectRatio = ratio.value"
      >
        {{ ratio.label }}
      </button>
    </div>
    <ImageCropper
      aria-label="Photo"
      :src="photo"
      :aspect-ratio="aspectRatio"
      :min-width="64"
      :min-height="64"
    >
      <ImageCropperViewport>
        <ImageCropperImage alt="Mount Fuji at sunset" />
        <ImageCropperSelection>
          <ImageCropperGrid />
        </ImageCropperSelection>
        <ImageCropperHandle
          v-for="position in handles"
          :key="position"
          :position="position"
        />
      </ImageCropperViewport>
      <div data-slot="row">
        <ImageCropperFlip>Flip</ImageCropperFlip>
        <ImageCropperFlip direction="vertical"
          >Flip Vertically</ImageCropperFlip
        >
      </div>
    </ImageCropper>
  </div>
</template>
