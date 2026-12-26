<script lang="ts">
  // Generated from registry/pro/coin-flip/coin-flip.spec.mjs: edit the spec, then run `pnpm generate`.
  // A heavy gold coin spinning on its edge on a dark table; a click tosses it high and it tumbles, lands and settles.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createCoinFlip } from '@uispace/pro/coin-flip'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createCoinFlip({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'coin-flip', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="coin-flip" data-us="" bind:this={root} class={className}>
  <canvas data-slot="coin-flip-canvas" aria-hidden="true"></canvas>
  <div data-slot="coin-flip-content">{@render children?.()}</div>
</div>
