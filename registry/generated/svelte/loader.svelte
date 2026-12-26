<script lang="ts">
  // Generated from registry/loader/loader.spec.mjs: edit the spec, then run `pnpm generate`.
  // A loading indicator in 130-odd styles: dots, bars, rings, spinners, morphing shapes, Apple-style and text loaders. Pure CSS, announced once by its label.
  import { onMount, untrack } from 'svelte'
  import { createLoader, type LoaderVariant } from '@uispace/core/loader'

  let { variant, label, text, size, class: className }: {
    variant?: LoaderVariant
    label?: string
    text?: string
    size?: 'sm' | 'md' | 'lg'
    class?: string
  } = $props()

  const controller = createLoader({
    variant: untrack(() => variant),
    label: untrack(() => label),
    text: untrack(() => text),
    size: untrack(() => size),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setVariant(variant))
  $effect(() => controller.setLabel(label))
  $effect(() => controller.setText(text))
  $effect(() => controller.setSize(size))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'loader', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span role="status" data-slot="loader" data-us="" bind:this={root} data-size={view.size} class={className}>
  <span data-slot="loader-art" aria-hidden="true" data-loader={view.variant} style:--n={view.count}>
    {#each view.parts as p (p.i)}
      <i style:--i={p.i}>{p.t}</i>
    {/each}
  </span>
  <span data-slot="loader-label">{view.label}</span>
</span>
