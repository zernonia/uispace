<script lang="ts">
  // Generated from registry/pro/glass-blob/glass-blob.spec.mjs: edit the spec, then run `pnpm generate`.
  // A liquid glass blob in iridescent colours; it swells toward the pointer and churns while held.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createGlassBlob } from '@uispace/pro/glass-blob'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createGlassBlob({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'glass-blob', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="glass-blob" data-us="" bind:this={root} class={className}>
  <canvas data-slot="glass-blob-canvas" aria-hidden="true"></canvas>
  <div data-slot="glass-blob-content">{@render children?.()}</div>
</div>
