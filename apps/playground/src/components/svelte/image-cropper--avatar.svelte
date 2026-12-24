<script lang="ts">
  import { onDestroy } from "svelte"
  import { cropImage } from "@ui-sdk/svelte/image"
  import {
    ImageCropper,
    ImageCropperImage,
    ImageCropperRotate,
    ImageCropperSelection,
    ImageCropperViewport,
    ImageCropperZoom,
    type ImageCrop,
  } from "@ui-sdk/svelte/image-cropper"

  const photo = "/demo/fuji.jpg"

  let crop = $state<ImageCrop>()
  let avatar = $state<string>()

  async function save() {
    if (!crop) {
      return
    }
    const file = await cropImage(photo, crop, { width: 128, shape: "circle" })
    if (avatar) {
      URL.revokeObjectURL(avatar)
    }
    avatar = URL.createObjectURL(file)
  }

  onDestroy(() => avatar && URL.revokeObjectURL(avatar))
</script>

<ImageCropper
  bind:crop
  aria-label="Profile photo"
  src={photo}
  mode="frame"
  aspectRatio={1}
  shape="circle"
  maxZoom={4}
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
    <button type="button" onclick={save}>Save Avatar</button>
    {#if avatar}
      <img data-slot="image-cropper-avatar" src={avatar} alt="Your new avatar" />
    {/if}
  </div>
</ImageCropper>
