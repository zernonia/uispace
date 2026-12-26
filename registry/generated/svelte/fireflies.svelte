<script lang="ts">
  // Generated from registry/fireflies/fireflies.spec.mjs: edit the spec, then run `pnpm generate`.
  // Soft lights drifting and blinking in the dark; they swarm around the pointer and flare while held.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createFireflies } from '@uispace/scenes/fireflies'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createFireflies({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'fireflies', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="fireflies" data-us="" bind:this={root} class={className}>
  <canvas data-slot="fireflies-canvas" aria-hidden="true"></canvas>
  <div data-slot="fireflies-content">{@render children?.()}</div>
</div>
