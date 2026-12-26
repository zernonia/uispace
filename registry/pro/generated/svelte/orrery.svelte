<script lang="ts">
  // Generated from registry/pro/orrery/orrery.spec.mjs: edit the spec, then run `pnpm generate`.
  // A brass clockwork solar system with planets on arms turning around a glowing sun; the pointer tilts it and a click winds it up.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createOrrery } from '@uispace/pro/orrery'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createOrrery({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'orrery', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="orrery" data-us="" bind:this={root} class={className}>
  <canvas data-slot="orrery-canvas" aria-hidden="true"></canvas>
  <div data-slot="orrery-content">{@render children?.()}</div>
</div>
