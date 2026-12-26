<script lang="ts">
  // Generated from registry/color-palette/color-palette.spec.mjs: edit the spec, then run `pnpm generate`.
  // A colour palette whose swatches widen under the pointer to show their name and value, copied with a click.
  import { onMount, untrack } from 'svelte'
  import { createColorPalette, type Swatch } from '@uispace/core/color-palette'

  let { colors, heading, oncopy, class: className }: {
    colors: Swatch[]
    heading?: string
    oncopy?: (event: { value: string }) => void
    class?: string
  } = $props()

  const controller = createColorPalette({
    colors: untrack(() => colors),
    heading: untrack(() => heading),
    onCopy: (event) => oncopy?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setHeading(heading))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'color-palette', controller: controller, agent: {'actions':{'copy':'Copy a swatch’s value: pass the value as shown.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="color-palette" data-us="" bind:this={root} class={className}>
  {#if view.heading}
    <p data-slot="color-palette-title">{view.heading}</p>
  {/if}
  <div data-slot="color-palette-swatches">
    {#each view.swatches as c (c.id)}
      <button type="button" data-slot="color-palette-swatch" aria-label={c.label} data-copied={c.copied ? '' : undefined} onclick={() => controller.copy(c.value)} style:--swatch={c.value} style:--i={c.i}>
        <span data-slot="color-palette-name"><b>{c.name}</b><small>{c.note}</small></span>
      </button>
    {/each}
  </div>
</div>
