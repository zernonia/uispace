<script lang="ts">
  // Generated from registry/pro/tornado/tornado.spec.mjs: edit the spec, then run `pnpm generate`.
  // Thousands of specks spiralling up a twisting funnel whose foot follows the pointer; holding spins it into a storm.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createTornado } from '@uiverse/pro/tornado'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createTornado({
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

<div data-slot="tornado" bind:this={root}>
  <canvas data-slot="tornado-canvas" aria-hidden="true"></canvas>
  <div data-slot="tornado-content">{@render children?.()}</div>
</div>
