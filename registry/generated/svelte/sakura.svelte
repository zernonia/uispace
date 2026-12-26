<script lang="ts">
  // Generated from registry/sakura/sakura.spec.mjs: edit the spec, then run `pnpm generate`.
  // Cherry blossom petals tumbling down through soft light; the pointer’s breeze blows them aside and a click sends a gust.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSakura } from '@uispace/scenes/sakura'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createSakura({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sakura', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="sakura" data-us="" bind:this={root} class={className}>
  <canvas data-slot="sakura-canvas" aria-hidden="true"></canvas>
  <div data-slot="sakura-content">{@render children?.()}</div>
</div>
