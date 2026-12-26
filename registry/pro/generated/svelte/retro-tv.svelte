<script lang="ts">
  // Generated from registry/pro/retro-tv/retro-tv.spec.mjs: edit the spec, then run `pnpm generate`.
  // A chunky old television on a side table, its curved screen flickering with colour bars and scanlines; a click changes the channel through static.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createRetroTv } from '@uispace/pro/retro-tv'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createRetroTv({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'retro-tv', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="retro-tv" data-us="" bind:this={root} class={className}>
  <canvas data-slot="retro-tv-canvas" aria-hidden="true"></canvas>
  <div data-slot="retro-tv-content">{@render children?.()}</div>
</div>
