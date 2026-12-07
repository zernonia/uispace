<script lang="ts">
  // Generated from registry/pro/cursor-trail/cursor-trail.spec.mjs: edit the spec, then run `pnpm generate`.
  // A glowing ribbon of light that follows the pointer and fades behind it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createCursorTrail } from '@uiverse/pro/cursor-trail'

  let { color, children }: {
    color?: string
    children?: Snippet
  } = $props()

  const controller = createCursorTrail({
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

<div data-slot="cursor-trail" bind:this={root}>
  <canvas data-slot="cursor-trail-canvas" aria-hidden="true"></canvas>
  <div data-slot="cursor-trail-content">{@render children?.()}</div>
</div>
