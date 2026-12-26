<script lang="ts">
  // Generated from registry/blossom-picker/blossom-picker.spec.mjs: edit the spec, then run `pnpm generate`.
  // A colour picker that opens like a flower: pick a petal, then shade it lighter or darker on the arc beside it.
  import { onMount, untrack } from 'svelte'
  import { createBlossomPicker } from '@uispace/core/blossom-picker'

  let { hues, pastels, selected, shade, closed, onchange, onopenchange, class: className }: {
    hues?: number[]
    pastels?: number[]
    selected?: number
    shade?: number
    closed?: boolean
    onchange?: (event: { color: string; hex: string; index: number; shade: number }) => void
    onopenchange?: (event: { open: boolean }) => void
    class?: string
  } = $props()

  const controller = createBlossomPicker({
    hues: untrack(() => hues),
    pastels: untrack(() => pastels),
    selected: untrack(() => selected),
    shade: untrack(() => shade),
    closed: untrack(() => closed),
    onChange: (event) => onchange?.(event),
    onOpenChange: (event) => onopenchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHues(hues))
  $effect(() => controller.setPastels(pastels))
  $effect(() => controller.setSelected(selected))
  $effect(() => controller.setShade(shade))
  $effect(() => controller.setClosed(closed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'blossom-picker', controller: controller, agent: {'actions':{'pick':'Pick a colour by its petal index (outer petals first).','shadeTo':'Set the shade from 0 (lightest) to 100 (darkest).','toggle':'Fold the petals shut or open them: pass true to open, false to close, nothing to switch.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="blossom-picker" data-us="" bind:this={root} data-closed={view.open ? undefined : ''} class={className} style:--blossom={view.color} style:--blossom-base={view.base} style:--blossom-light={view.light} style:--blossom-dark={view.dark} style:--blossom-thumb={view.thumb}>
  <div data-slot="blossom-picker-flower" role="radiogroup" aria-label="Colour">
    {#each view.petals as x (x.id)}
      <button type="button" data-slot="blossom-picker-petal" role="radio" aria-hidden={view.open ? undefined : 'true'} data-ring={x.ring} aria-checked={x.on ? 'true' : 'false'} aria-label={x.label} title={x.label} tabindex={x.tab} onclick={() => controller.pick(x.i)} style:--angle={x.angle} style:--petal={x.color} style:--din={x.din} style:--dout={x.dout}></button>
    {/each}
  </div>
  <button type="button" data-slot="blossom-picker-center" aria-expanded={view.open ? 'true' : 'false'} aria-label={view.toggleLabel} onclick={() => controller.toggle()}></button>
  <div data-slot="blossom-picker-arc">
    <span data-slot="blossom-picker-thumb" role="slider" aria-label="Shade" aria-valuemin="0" aria-valuemax="100" aria-orientation="vertical" tabindex={view.open ? 0 : -1} aria-hidden={view.open ? undefined : 'true'} aria-valuenow={view.shade} aria-valuetext={view.shadeText}></span>
  </div>
  <output data-slot="blossom-picker-value" aria-live="polite">
    <span aria-hidden="true"></span>
    <b>{view.hex}</b>
    <small>{view.name} · {view.shadeText}</small>
  </output>
</div>
