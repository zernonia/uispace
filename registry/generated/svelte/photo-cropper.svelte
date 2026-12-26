<script lang="ts">
  // Generated from registry/photo-cropper/photo-cropper.spec.mjs: edit the spec, then run `pnpm generate`.
  // Crop an image after react-easy-crop: drag the image under a fixed frame, zoom with the wheel, a pinch or the slider, turn it in quarter turns, pick an aspect, and get the crop in pixels.
  import { onMount, untrack } from 'svelte'
  import { createPhotoCropper, type CropArea, type CropAspect } from '@uispace/core/photo-cropper'

  let { image, alt, aspect, aspects, shape, maxZoom, oncropchange, class: className }: {
    image: string
    alt?: string
    aspect?: number
    aspects?: CropAspect[]
    shape?: 'rect' | 'round'
    maxZoom?: number
    oncropchange?: (event: { pixels: CropArea; percent: CropArea; zoom: number; rotation: number }) => void
    class?: string
  } = $props()

  const controller = createPhotoCropper({
    image: untrack(() => image),
    alt: untrack(() => alt),
    aspect: untrack(() => aspect),
    aspects: untrack(() => aspects),
    shape: untrack(() => shape),
    maxZoom: untrack(() => maxZoom),
    onCropChange: (event) => oncropchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setImage(image))
  $effect(() => controller.setAlt(alt))
  $effect(() => controller.setAspect(aspect))
  $effect(() => controller.setAspects(aspects))
  $effect(() => controller.setShape(shape))
  $effect(() => controller.setMaxZoom(maxZoom))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'photo-cropper', controller: controller, agent: {'actions':{'rotate':'Turn the image a quarter turn; pass degrees in multiples of 90 for more, or -90 to turn back.','reset':'Go back to the whole image, unturned.','getCrop':'Read the crop as it is.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="photo-cropper" data-us="" bind:this={root} data-moving={view.moving ? '' : undefined} data-round={view.round ? '' : undefined} data-ready={view.ready ? '' : undefined} class={className}>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div data-slot="photo-cropper-stage" tabindex="0" role="group" aria-roledescription="image cropper" aria-label="Drag to move the image, arrow keys to nudge it, + and − to zoom, R to rotate" style:--fw={view.frame.w} style:--fh={view.frame.h}>
    <img data-slot="photo-cropper-image" decoding="async" draggable="false" src={view.image} alt={view.alt} style:--w={view.media.w} style:--h={view.media.h} style:--x={view.media.x} style:--y={view.media.y} style:--zoom={view.media.zoom} style:--scale={view.media.scale} style:--rotate={view.media.rotate} />
    <div data-slot="photo-cropper-frame" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    {#if view.size}
      <span data-slot="photo-cropper-size" aria-live="polite">{view.size}</span>
    {/if}
  </div>
  <div data-slot="photo-cropper-bar">
    {#if view.aspects.length}
      <div data-slot="photo-cropper-aspects" role="radiogroup" aria-label="Aspect">
        {#each view.aspects as a (a.id)}
          <button type="button" role="radio" data-slot="photo-cropper-aspect" aria-checked={a.on ? 'true' : 'false'} onclick={() => controller.setAspect(a.value)}>{a.label}</button>
        {/each}
      </div>
    {/if}
    <label data-slot="photo-cropper-zoom-field">
      <span>{'Zoom'}</span>
      <input type="range" data-slot="photo-cropper-zoom" step="0.01" aria-label="Zoom" min={view.zoomMin} max={view.zoomMax} />
      <output>{view.zoomText}</output>
    </label>
    <button type="button" data-slot="photo-cropper-button" aria-label="Rotate left" title="Rotate left" onclick={() => controller.rotate(-90)}>
      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8"></path>
        <path d="M3 3v5h5"></path>
      </svg>
    </button>
    <button type="button" data-slot="photo-cropper-button" aria-label="Rotate right" title="Rotate right" onclick={() => controller.rotate(90)}>
      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
        <path d="M21 12a9 9 0 1 1-3-6.7L21 8"></path>
        <path d="M21 3v5h-5"></path>
      </svg>
    </button>
    <button type="button" data-slot="photo-cropper-button" aria-label="Reset" title="Reset" onclick={() => controller.reset()}>
      <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
        <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
        <path d="M21 3v5h-5"></path>
        <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
        <path d="M3 21v-5h5"></path>
      </svg>
    </button>
  </div>
</figure>
