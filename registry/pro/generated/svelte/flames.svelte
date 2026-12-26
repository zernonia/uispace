<script lang="ts">
  // Generated from registry/pro/flames/flames.spec.mjs: edit the spec, then run `pnpm generate`.
  // A fire licking up from the bottom edge to a white-hot core; it leans toward the pointer, holding stokes it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createFlames } from '@uispace/pro/flames'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createFlames({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'flames', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="flames" data-us="" bind:this={root} class={className}>
  <canvas data-slot="flames-canvas" aria-hidden="true"></canvas>
  <div data-slot="flames-content">{@render children?.()}</div>
</div>
