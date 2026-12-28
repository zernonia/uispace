<script lang="ts">
  // Generated from registry/gradient-editor/gradient-editor.spec.mjs: edit the spec, then run `pnpm generate`.
  // Build a gradient by hand: press the strip for a new colour, slide the stops, turn the line on the picture itself, and copy the CSS.
  import { onMount, untrack } from 'svelte'
  import { createGradientEditor, type GradientValue } from '@uispace/core/gradient-editor'
  import NumberScrubber from './number-scrubber.svelte'
  import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/svelte/segmented-control'

  let { value, label, onchange, class: className }: {
    value?: GradientValue
    label?: string
    onchange?: (event: GradientValue & { css: string }) => void
    class?: string
  } = $props()

  const controller = createGradientEditor({
    value: untrack(() => value),
    label: untrack(() => label),
    onChange: (event) => onchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'gradient-editor', controller: controller, agent: {'actions':{'kind':'Pass \'linear\', \'radial\' or \'conic\'.','turn':'Set the angle in degrees.','flip':'Put the colours in the other order.','toggleSmooth':'Mix the colours in oklab, or plainly.','copy':'Copy the CSS.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="gradient-editor" data-us="" bind:this={root} aria-label={view.label} data-kind={view.kind} class={className}>
  <div data-slot="gradient-editor-view" style:--paint={view.css}>
    {#if view.turns}
      <button type="button" data-slot="gradient-editor-knob" role="slider" aria-label="Angle" aria-valuemin="0" aria-valuemax="359" aria-valuenow={view.angle} aria-valuetext={view.angle + ' degrees'} style:--x={view.kx} style:--y={view.ky}></button>
    {/if}
  </div>
  <div data-slot="gradient-editor-strip" role="group" aria-label="Colours. Press between two to add one" style:--paint={view.strip}>
    {#each view.stops as x (x.id)}
      <button type="button" data-slot="gradient-editor-stop" role="slider" aria-label="Colour stop" aria-valuemin="0" aria-valuemax="100" data-stop={x.id} aria-valuenow={x.now} aria-valuetext={x.said} data-picked={x.picked ? '' : undefined} data-away={x.away ? '' : undefined} style:--x={x.x} style:--c={x.color}></button>
    {/each}
  </div>
  <div data-slot="gradient-editor-row">
    <span data-slot="gradient-editor-swatch">
      <input data-slot="gradient-editor-color" type="color" aria-label="Colour of this stop" />
      <input data-slot="gradient-editor-hex" type="text" aria-label="Hex" autocomplete="off" maxlength="7" />
    </span>
    <NumberScrubber label="At" unit="%" value={view.at} min={0} max={100} onvaluechange={($event) => controller.place($event.value)} />
    <button type="button" data-slot="button" data-variant="outline" data-size="sm" disabled={!view.canRemove} onclick={() => controller.remove()}>Remove</button>
  </div>
  <div data-slot="gradient-editor-row">
    <SegmentedControl data-part="gradient-editor-kinds" aria-label="Kind of gradient" value={view.kind} onValueChange={($value: any) => controller.kind($value)}>
      <SegmentedControlIndicator></SegmentedControlIndicator>
      <SegmentedControlItem value="linear">Linear</SegmentedControlItem>
      <SegmentedControlItem value="radial">Radial</SegmentedControlItem>
      <SegmentedControlItem value="conic">Conic</SegmentedControlItem>
    </SegmentedControl>
    {#if view.turns}
      <NumberScrubber label="Angle" unit="°" value={view.angle} min={0} max={360} onvaluechange={($event) => controller.turn($event.value)} />
    {/if}
  </div>
  <footer data-slot="gradient-editor-foot">
    <button type="button" data-slot="button" data-variant="outline" data-size="sm" onclick={() => controller.flip()}>Flip</button>
    <button type="button" data-slot="button" data-variant="outline" data-size="sm" aria-pressed={view.smooth ? 'true' : 'false'} onclick={() => controller.toggleSmooth()}>Smooth</button>
    <button type="button" data-slot="button" data-variant="solid" data-size="sm" onclick={() => controller.copy()}>{view.copyLabel}</button>
  </footer>
</section>
