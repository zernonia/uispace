<script lang="ts">
  // Generated from registry/aspect-ratio/aspect-ratio.spec.mjs: edit the spec, then run `pnpm generate`.
  // Keeps its content at a ratio (16 / 9 by default) at any width.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createAspectRatio } from '@uispace/core/aspect-ratio'

  let { ratio, children, class: className }: {
    ratio?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createAspectRatio({
    ratio: untrack(() => ratio),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setRatio(ratio))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'aspect-ratio', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="aspect-ratio" data-us="" bind:this={root} class={className} style:--aspect-ratio={view.ratio ?? 16 / 9}>{@render children?.()}</div>
