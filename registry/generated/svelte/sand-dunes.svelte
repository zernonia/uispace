<script lang="ts">
  // Generated from registry/sand-dunes/sand-dunes.spec.mjs: edit the spec, then run `pnpm generate`.
  // Rolling dunes at golden hour with sand streaming off the crests as the camera glides over them; the pointer steers and holding lifts the wind.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSandDunes } from '@uispace/scenes/sand-dunes'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createSandDunes({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sand-dunes', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="sand-dunes" data-us="" bind:this={root} class={className}>
  <canvas data-slot="sand-dunes-canvas" aria-hidden="true"></canvas>
  <div data-slot="sand-dunes-content">{@render children?.()}</div>
</div>
