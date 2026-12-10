<script lang="ts">
  // Generated from registry/loader/loader.spec.mjs: edit the spec, then run `pnpm generate`.
  // A loading indicator in 130-odd styles: dots, bars, rings, spinners, morphing shapes, Apple-style and text loaders. Pure CSS, announced once by its label.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createLoader, type LoaderVariant } from '@uiverse/core/loader'

  let { variant, label, text, size }: {
    variant?: LoaderVariant
    label?: string
    text?: string
    size?: 'sm' | 'md' | 'lg'
  } = $props()

  const controller = createLoader({
    variant: untrack(() => variant),
    label: untrack(() => label),
    text: untrack(() => text),
    size: untrack(() => size),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setVariant(variant))
  $effect(() => controller.setLabel(label))
  $effect(() => controller.setText(text))
  $effect(() => controller.setSize(size))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span role="status" data-slot="loader" bind:this={root} data-size={state.size}>
  <span data-slot="loader-art" aria-hidden="true" data-loader={state.variant} style:--n={state.count}>
    {#each state.parts as p (p.i)}
      <i style:--i={p.i}>{p.t}</i>
    {/each}
  </span>
  <span data-slot="loader-label">{state.label}</span>
</span>
