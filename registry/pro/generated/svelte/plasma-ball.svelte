<script lang="ts">
  // Generated from registry/pro/plasma-ball/plasma-ball.spec.mjs: edit the spec, then run `pnpm generate`.
  // A glass globe of lightning tendrils; one reaches for the pointer and holding makes them crackle.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createPlasmaBall } from '@uispace/pro/plasma-ball'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createPlasmaBall({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'plasma-ball', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="plasma-ball" data-us="" bind:this={root} class={className}>
  <canvas data-slot="plasma-ball-canvas" aria-hidden="true"></canvas>
  <div data-slot="plasma-ball-content">{@render children?.()}</div>
</div>
