<script lang="ts">
  // Generated from registry/pro/crystal/crystal.spec.mjs: edit the spec, then run `pnpm generate`.
  // A faceted gem splitting light into the theme colours inside a cage of glowing edges.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createCrystal } from '@uispace/pro/crystal'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createCrystal({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'crystal', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="crystal" data-us="" bind:this={root} class={className}>
  <canvas data-slot="crystal-canvas" aria-hidden="true"></canvas>
  <div data-slot="crystal-content">{@render children?.()}</div>
</div>
