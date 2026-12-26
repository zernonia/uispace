<script lang="ts">
  // Generated from registry/pro/hologram-card/hologram-card.spec.mjs: edit the spec, then run `pnpm generate`.
  // A floating holographic card with foil, scanlines and glitches; it tilts toward the pointer.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createHologramCard } from '@uispace/pro/hologram-card'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createHologramCard({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hologram-card', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="hologram-card" data-us="" bind:this={root} class={className}>
  <canvas data-slot="hologram-card-canvas" aria-hidden="true"></canvas>
  <div data-slot="hologram-card-content">{@render children?.()}</div>
</div>
