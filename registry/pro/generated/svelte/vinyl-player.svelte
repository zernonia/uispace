<script lang="ts">
  // Generated from registry/pro/vinyl-player/vinyl-player.spec.mjs: edit the spec, then run `pnpm generate`.
  // A turntable with grooves catching a moving sheen as the record spins; a click lifts or drops the tonearm and the platter spins up or winds down.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createVinylPlayer } from '@uispace/pro/vinyl-player'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createVinylPlayer({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'vinyl-player', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="vinyl-player" data-us="" bind:this={root} class={className}>
  <canvas data-slot="vinyl-player-canvas" aria-hidden="true"></canvas>
  <div data-slot="vinyl-player-content">{@render children?.()}</div>
</div>
