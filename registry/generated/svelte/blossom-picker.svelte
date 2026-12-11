<script lang="ts">
  // Generated from registry/blossom-picker/blossom-picker.spec.mjs: edit the spec, then run `pnpm generate`.
  // A colour picker that opens like a flower: pick a petal, then shade it lighter or darker on the arc beside it.
  import { onMount, untrack } from 'svelte'
  import { createBlossomPicker } from '@uiverse/core/blossom-picker'

  let { hues, pastels, selected, shade, onchange }: {
    hues?: number[]
    pastels?: number[]
    selected?: number
    shade?: number
    onchange?: (event: { color: string; hex: string; index: number; shade: number }) => void
  } = $props()

  const controller = createBlossomPicker({
    hues: untrack(() => hues),
    pastels: untrack(() => pastels),
    selected: untrack(() => selected),
    shade: untrack(() => shade),
    onChange: (event) => onchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHues(hues))
  $effect(() => controller.setPastels(pastels))
  $effect(() => controller.setSelected(selected))
  $effect(() => controller.setShade(shade))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="blossom-picker" bind:this={root} style:--blossom={view.color} style:--blossom-base={view.base} style:--blossom-light={view.light} style:--blossom-dark={view.dark} style:--blossom-thumb={view.thumb}>
  <div data-slot="blossom-picker-flower" role="radiogroup" aria-label="Colour">
    {#each view.petals as x (x.id)}
      <button type="button" data-slot="blossom-picker-petal" role="radio" data-ring={x.ring} aria-checked={x.on ? 'true' : 'false'} aria-label={x.label} title={x.label} tabindex={x.tab} onclick={() => controller.pick(x.i)} style:--angle={x.angle} style:--petal={x.color}></button>
    {/each}
    <span data-slot="blossom-picker-center" aria-hidden="true"></span>
  </div>
  <div data-slot="blossom-picker-arc">
    <span data-slot="blossom-picker-thumb" role="slider" tabindex="0" aria-label="Shade" aria-valuemin="0" aria-valuemax="100" aria-orientation="vertical" aria-valuenow={view.shade} aria-valuetext={view.shadeText}></span>
  </div>
  <output data-slot="blossom-picker-value" aria-live="polite">
    <span aria-hidden="true"></span>
    <b>{view.hex}</b>
    <small>{view.name} · {view.shadeText}</small>
  </output>
</div>
