<script lang="ts">
  // Generated from registry/confetti/confetti.spec.mjs: edit the spec, then run `pnpm generate`.
  // Wrap a button: clicking it bursts confetti from the click, tumbling and falling around it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createConfetti } from '@uiverse/core/confetti'

  let { colors, children }: {
    colors?: string[]
    children?: Snippet
  } = $props()

  const controller = createConfetti({
    colors: untrack(() => colors),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="confetti" bind:this={root}>
  <canvas data-slot="confetti-canvas" aria-hidden="true"></canvas>
  {@render children?.()}
</span>
