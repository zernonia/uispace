<script lang="ts">
  // Generated from registry/color-studio/color-studio.spec.mjs: edit the spec, then run `pnpm generate`.
  // A colour studio: pick and shade a colour on the blossom, add it to the palette, copy any swatch.
  import { onMount, untrack } from 'svelte'
  import { createColorStudio, type Swatch } from '@uispace/core/blocks/color-studio'
  import BlossomPicker from './blossom-picker.svelte'
  import ColorPalette from './color-palette.svelte'

  let { heading, subheading, colors, max, onadd, class: className }: {
    heading?: string
    subheading?: string
    colors?: Swatch[]
    max?: number
    onadd?: (event: { value: string }) => void
    class?: string
  } = $props()

  const controller = createColorStudio({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    colors: untrack(() => colors),
    max: untrack(() => max),
    onAdd: (event) => onadd?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setColors(colors))
  $effect(() => controller.setMax(max))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'color-studio', controller: controller, agent: {'actions':{'pick':'Set the colour: pass a hex like #3b82f6.','add':'Add the current colour to the palette.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="color-studio" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="color-studio-grid">
    <article data-slot="block-panel" data-panel="pick">
      <header data-slot="block-panel-head"><h3>Pick a colour</h3></header>
      <BlossomPicker onchange={($event) => controller.pick($event.hex)} />
      <button type="button" data-slot="button" disabled={!view.canAdd} onclick={() => controller.add()} style:--swatch={view.hex}><i aria-hidden="true"></i>{view.addLabel}</button>
    </article>
    <ColorPalette colors={view.swatches} heading={view.paletteHeading} />
  </div>
</section>
