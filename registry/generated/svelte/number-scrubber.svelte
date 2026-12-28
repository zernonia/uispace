<script lang="ts">
  // Generated from registry/number-scrubber/number-scrubber.spec.mjs: edit the spec, then run `pnpm generate`.
  // A number you change by dragging, as design tools do, or by typing it, sums and all. Add the ruler and it is a dial to flick, with whatever you put inside following along.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createNumberScrubber } from '@uispace/core/number-scrubber'

  let { value, min, max, step, label, unit, ruler, disabled, onvaluechange, oncommit, children, class: className }: {
    value?: number
    min?: number
    max?: number
    step?: number
    label?: string
    unit?: string
    ruler?: boolean
    disabled?: boolean
    onvaluechange?: (event: { value: number }) => void
    oncommit?: (event: { value: number }) => void
    children?: Snippet
    class?: string
  } = $props()

  const controller = createNumberScrubber({
    value: untrack(() => value),
    min: untrack(() => min),
    max: untrack(() => max),
    step: untrack(() => step),
    label: untrack(() => label),
    unit: untrack(() => unit),
    ruler: untrack(() => ruler),
    disabled: untrack(() => disabled),
    onValueChange: (event) => onvaluechange?.(event),
    onCommit: (event) => oncommit?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setMin(min))
  $effect(() => controller.setMax(max))
  $effect(() => controller.setStep(step))
  $effect(() => controller.setLabel(label))
  $effect(() => controller.setUnit(unit))
  $effect(() => controller.setRuler(ruler))
  $effect(() => controller.setDisabled(disabled))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'number-scrubber', controller: controller, agent: {'actions':{'set':'Set the number.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="number-scrubber" data-us="" bind:this={root} data-disabled={view.disabled ? '' : undefined} data-ruler={view.ruler ? '' : undefined} class={className}>
  {@render children?.()}
  {#if view.ruler}
    <div data-slot="number-scrubber-ruler" aria-hidden="true">
      <i data-slot="number-scrubber-marks"></i>
      <i data-slot="number-scrubber-needle"></i>
    </div>
  {/if}
  <label data-slot="number-scrubber-field">
    <span data-slot="number-scrubber-label">{view.label}</span>
    <input data-slot="number-scrubber-input" type="text" inputmode="decimal" autocomplete="off" role="spinbutton" aria-valuenow={view.value} aria-valuemin={view.min} aria-valuemax={view.max} aria-valuetext={view.said} disabled={view.disabled} />
  </label>
</div>
