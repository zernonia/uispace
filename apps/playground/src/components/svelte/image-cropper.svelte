<script lang="ts">
  import {
    ImageCropper,
    ImageCropperFlip,
    ImageCropperGrid,
    ImageCropperHandle,
    ImageCropperImage,
    ImageCropperSelection,
    ImageCropperViewport,
  } from "@ui-sdk/svelte/image-cropper"

  const photo = "/demo/fuji.jpg"

  const ratios = [
    { label: "Free", value: undefined },
    { label: "Square", value: 1 },
    { label: "Wide", value: 16 / 9 },
  ]

  const handles = ["nw", "n", "ne", "e", "se", "s", "sw", "w"] as const

  let aspectRatio = $state<number>()
</script>

<div data-slot="stack">
  <div data-slot="controls">
    {#each ratios as ratio (ratio.label)}
      <button
        type="button"
        aria-pressed={aspectRatio === ratio.value}
        onclick={() => (aspectRatio = ratio.value)}
      >
        {ratio.label}
      </button>
    {/each}
  </div>
  <ImageCropper
    aria-label="Photo"
    src={photo}
    {aspectRatio}
    minWidth={64}
    minHeight={64}
  >
    <ImageCropperViewport>
      <ImageCropperImage alt="Mount Fuji at sunset" />
      <ImageCropperSelection>
        <ImageCropperGrid />
      </ImageCropperSelection>
      {#each handles as position (position)}
        <ImageCropperHandle {position} />
      {/each}
    </ImageCropperViewport>
    <div data-slot="row">
      <ImageCropperFlip>Flip</ImageCropperFlip>
      <ImageCropperFlip direction="vertical">Flip Vertically</ImageCropperFlip>
    </div>
  </ImageCropper>
</div>
