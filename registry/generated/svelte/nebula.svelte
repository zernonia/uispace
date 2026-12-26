<script lang="ts">
  // Generated from registry/nebula/nebula.spec.mjs: edit the spec, then run `pnpm generate`.
  // Layered clouds of glowing gas over a star field with pointer parallax; holding lights a new star.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createNebula } from '@uispace/scenes/nebula'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createNebula({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'nebula', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="nebula" data-us="" bind:this={root} class={className}>
  <canvas data-slot="nebula-canvas" aria-hidden="true"></canvas>
  <div data-slot="nebula-content">{@render children?.()}</div>
</div>
