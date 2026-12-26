<script lang="ts">
  // Generated from registry/angle-slider/angle-slider.spec.mjs: edit the spec, then run `pnpm generate`.
  // A dial you turn by dragging around it (or with the arrow keys) to pick an angle; the arc fills as it turns.
  import { onMount, untrack } from 'svelte'
  import { createAngleSlider } from '@uispace/core/angle-slider'

  let { value, step, onvaluechange, class: className }: {
    value?: number
    step?: number
    onvaluechange?: (event: { value: number }) => void
    class?: string
  } = $props()

  const controller = createAngleSlider({
    value: untrack(() => value),
    step: untrack(() => step),
    onValueChange: (event) => onvaluechange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setStep(step))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'angle-slider', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="angle-slider" data-us="" bind:this={root} data-dragging={view.dragging ? '' : undefined} class={className} style:--angle={view.value + 'deg'}>
  <div data-slot="angle-slider-dial">
    <span data-slot="angle-slider-arc" aria-hidden="true"></span>
    <span data-slot="angle-slider-hand">
      <span role="slider" tabindex="0" data-slot="angle-slider-thumb" aria-label="Angle" aria-valuemin="0" aria-valuemax="359" aria-valuenow={view.value} aria-valuetext={view.value + ' degrees'}></span>
    </span>
    <span data-slot="angle-slider-value">{view.value}°</span>
  </div>
</div>
