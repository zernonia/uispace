<script lang="ts">
  // Generated from registry/angle-slider/angle-slider.spec.mjs: edit the spec, then run `pnpm generate`.
  // A dial you turn by dragging around it (or with the arrow keys) to pick an angle; the arc fills as it turns.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createAngleSlider } from '@uiverse/core/angle-slider'

  let { value, step, onvaluechange }: {
    value?: number
    step?: number
    onvaluechange?: (event: { value: number }) => void
  } = $props()

  const controller = createAngleSlider({
    value: untrack(() => value),
    step: untrack(() => step),
    onValueChange: (event) => onvaluechange?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setStep(step))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="angle-slider" bind:this={root} data-dragging={state.dragging ? '' : undefined} style:--angle={state.value + 'deg'}>
  <div data-slot="angle-slider-dial">
    <span data-slot="angle-slider-arc" aria-hidden="true"></span>
    <span data-slot="angle-slider-hand" aria-hidden="true">
      <span role="slider" tabindex="0" data-slot="angle-slider-thumb" aria-label="Angle" aria-valuemin="0" aria-valuemax="359" aria-valuenow={state.value} aria-valuetext={state.value + ' degrees'}></span>
    </span>
    <span data-slot="angle-slider-value">{state.value}°</span>
  </div>
</div>
