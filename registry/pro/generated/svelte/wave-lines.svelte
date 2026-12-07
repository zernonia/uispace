<script lang="ts">
  // Generated from registry/pro/wave-lines/wave-lines.spec.mjs: edit the spec, then run `pnpm generate`.
  // Rows of fine lines that undulate and bunch up around the pointer.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createWaveLines } from '@uiverse/pro/wave-lines'

  let { color, children }: {
    color?: string
    children?: Snippet
  } = $props()

  const controller = createWaveLines({
    color: untrack(() => color),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColor(color))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="wave-lines" bind:this={root}>
  <canvas data-slot="wave-lines-canvas" aria-hidden="true"></canvas>
  <div data-slot="wave-lines-content">{@render children?.()}</div>
</div>
