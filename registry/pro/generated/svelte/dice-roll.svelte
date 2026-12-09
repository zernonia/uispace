<script lang="ts">
  // Generated from registry/pro/dice-roll/dice-roll.spec.mjs: edit the spec, then run `pnpm generate`.
  // Two dice on a felt tray; a click throws them tumbling across the felt to bounce off the rim and settle on a face.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createDiceRoll } from '@uiverse/pro/dice-roll'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createDiceRoll({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="dice-roll" bind:this={root}>
  <canvas data-slot="dice-roll-canvas" aria-hidden="true"></canvas>
  <div data-slot="dice-roll-content">{@render children?.()}</div>
</div>
