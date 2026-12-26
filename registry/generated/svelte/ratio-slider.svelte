<script lang="ts">
  // Generated from registry/ratio-slider/ratio-slider.spec.mjs: edit the spec, then run `pnpm generate`.
  // One bar split in two: drag the divider, press the bar or use the arrow keys to set the ratio; labels step off the bar when their side gets narrow.
  import { onMount, untrack } from 'svelte'
  import { createRatioSlider } from '@uispace/core/ratio-slider'

  let { value, leftLabel, rightLabel, step, disabled, sound, onchange, class: className }: {
    value?: number
    leftLabel?: string
    rightLabel?: string
    step?: number
    disabled?: boolean
    sound?: boolean
    onchange?: (event: { value: number; left: number; right: number }) => void
    class?: string
  } = $props()

  const controller = createRatioSlider({
    value: untrack(() => value),
    leftLabel: untrack(() => leftLabel),
    rightLabel: untrack(() => rightLabel),
    step: untrack(() => step),
    disabled: untrack(() => disabled),
    sound: untrack(() => sound),
    onChange: (event) => onchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setLeftLabel(leftLabel))
  $effect(() => controller.setRightLabel(rightLabel))
  $effect(() => controller.setStep(step))
  $effect(() => controller.setDisabled(disabled))
  $effect(() => controller.setSound(sound))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'ratio-slider', controller: controller, agent: {'actions':{'to':'Set the ratio, 0 to 100.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="ratio-slider" data-us="" bind:this={root} data-disabled={view.disabled ? '' : undefined} data-compact-left={view.compactLeft ? '' : undefined} data-compact-right={view.compactRight ? '' : undefined} class={className}>
  <div data-slot="ratio-slider-bar">
    <div data-slot="ratio-slider-left">
      <span data-slot="ratio-slider-label"><b>{view.leftLabel}</b><small>{view.value}%</small></span>
    </div>
    <span data-slot="ratio-slider-handle" role="slider" aria-valuemin="0" aria-valuemax="100" tabindex={view.disabled ? -1 : 0} aria-disabled={view.disabled ? 'true' : undefined} aria-label={view.label} aria-valuenow={view.value} aria-valuetext={view.valueText}></span>
    <div data-slot="ratio-slider-right">
      <span data-slot="ratio-slider-label"><b>{view.rightLabel}</b><small>{view.right}%</small></span>
    </div>
  </div>
</div>
