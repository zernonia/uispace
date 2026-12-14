<script lang="ts">
  // Generated from registry/constellation/constellation.spec.mjs: edit the spec, then run `pnpm generate`.
  // Stars drifting in depth, linked by faint lines when close; stars near the pointer light up and a click sends a pulse.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createConstellation } from '@uispace/scenes/constellation'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createConstellation({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'constellation', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="constellation" bind:this={root}>
  <canvas data-slot="constellation-canvas" aria-hidden="true"></canvas>
  <div data-slot="constellation-content">{@render children?.()}</div>
</div>
