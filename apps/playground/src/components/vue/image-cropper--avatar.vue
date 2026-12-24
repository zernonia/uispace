<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue"
import { cropImage } from "@ui-sdk/vue/image"
import {
  ImageCropper,
  ImageCropperImage,
  ImageCropperRotate,
  ImageCropperSelection,
  ImageCropperViewport,
  ImageCropperZoom,
  type ImageCrop,
} from "@ui-sdk/vue/image-cropper"

const photo = "/demo/fuji.jpg"

const crop = ref<ImageCrop>()
const avatar = ref<string>()

async function save() {
  if (!crop.value) {
    return
  }
  const file = await cropImage(photo, crop.value, {
    width: 128,
    shape: "circle",
  })
  if (avatar.value) {
    URL.revokeObjectURL(avatar.value)
  }
  avatar.value = URL.createObjectURL(file)
}

onBeforeUnmount(() => avatar.value && URL.revokeObjectURL(avatar.value))
</script>

<template>
  <ImageCropper
    v-model:crop="crop"
    aria-label="Profile photo"
    :src="photo"
    mode="frame"
    :aspect-ratio="1"
    shape="circle"
    :max-zoom="4"
  >
    <ImageCropperViewport>
      <ImageCropperImage alt="Mount Fuji at sunset" />
      <ImageCropperSelection />
    </ImageCropperViewport>
    <div data-slot="row">
      <ImageCropperZoom />
      <ImageCropperRotate>Rotate</ImageCropperRotate>
    </div>
    <div data-slot="row">
      <button type="button" @click="save">Save Avatar</button>
      <img v-if="avatar" data-slot="image-cropper-avatar" :src="avatar" alt="Your new avatar" />
    </div>
  </ImageCropper>
</template>
