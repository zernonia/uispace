<script lang="ts">
  // Generated from registry/pro/cursor-trail/cursor-trail.spec.mjs: edit the spec, then run `pnpm generate`.
  // A glowing ribbon of light that follows the pointer and fades behind it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createCursorTrail } from '@uispace/pro/cursor-trail'

  let { color, children, class: className }: {
    color?: string
    children?: Snippet
    class?: string
  } = $props()

  const controller = createCursorTrail({
    color: untrack(() => color),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColor(color))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'cursor-trail', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="cursor-trail" data-us="" bind:this={root} class={className}>
  <canvas data-slot="cursor-trail-canvas" aria-hidden="true"></canvas>
  <div data-slot="cursor-trail-content">{@render children?.()}</div>
</div>
