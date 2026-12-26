<script lang="ts">
  // Generated from registry/pro/jellyfish/jellyfish.spec.mjs: edit the spec, then run `pnpm generate`.
  // Translucent jellyfish pulsing through deep water with long tentacles trailing; they drift toward the pointer and all pulse at once on a click.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createJellyfish } from '@uispace/pro/jellyfish'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createJellyfish({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'jellyfish', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="jellyfish" data-us="" bind:this={root} class={className}>
  <canvas data-slot="jellyfish-canvas" aria-hidden="true"></canvas>
  <div data-slot="jellyfish-content">{@render children?.()}</div>
</div>
