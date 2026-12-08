<script lang="ts">
  // Generated from registry/aspect-ratio/aspect-ratio.spec.mjs: edit the spec, then run `pnpm generate`.
  // Keeps its content at a ratio (16 / 9 by default) at any width.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createAspectRatio } from '@uiverse/core/aspect-ratio'

  let { ratio, children }: {
    ratio?: number
    children?: Snippet
  } = $props()

  const controller = createAspectRatio({
    ratio: untrack(() => ratio),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setRatio(ratio))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="aspect-ratio" bind:this={root} style:--aspect-ratio={state.ratio ?? 16 / 9}>{@render children?.()}</div>
