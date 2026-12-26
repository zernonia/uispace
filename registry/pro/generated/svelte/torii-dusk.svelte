<script lang="ts">
  // Generated from registry/pro/torii-dusk/torii-dusk.spec.mjs: edit the spec, then run `pnpm generate`.
  // A vermilion shrine gate standing in still water at dusk, mist on the surface and lanterns drifting past; the pointer swings the view and a click brightens the lanterns.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createToriiDusk } from '@uispace/pro/torii-dusk'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createToriiDusk({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'torii-dusk', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="torii-dusk" data-us="" bind:this={root} class={className}>
  <canvas data-slot="torii-dusk-canvas" aria-hidden="true"></canvas>
  <div data-slot="torii-dusk-content">{@render children?.()}</div>
</div>
