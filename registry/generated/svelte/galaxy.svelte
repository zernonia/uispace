<script lang="ts">
  // Generated from registry/galaxy/galaxy.spec.mjs: edit the spec, then run `pnpm generate`.
  // A spiral galaxy of glowing stars, inner ones orbiting faster; the pointer tilts the disc.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createGalaxy } from '@uispace/scenes/galaxy'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createGalaxy({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'galaxy', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="galaxy" data-us="" bind:this={root} class={className}>
  <canvas data-slot="galaxy-canvas" aria-hidden="true"></canvas>
  <div data-slot="galaxy-content">{@render children?.()}</div>
</div>
