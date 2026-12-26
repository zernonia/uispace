<script lang="ts">
  // Generated from registry/pro/caustics/caustics.spec.mjs: edit the spec, then run `pnpm generate`.
  // The shifting web of light on a pool floor; the pointer drags a ripple through the water.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createCaustics } from '@uispace/pro/caustics'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createCaustics({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'caustics', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="caustics" data-us="" bind:this={root} class={className}>
  <canvas data-slot="caustics-canvas" aria-hidden="true"></canvas>
  <div data-slot="caustics-content">{@render children?.()}</div>
</div>
