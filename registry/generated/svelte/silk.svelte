<script lang="ts">
  // Generated from registry/silk/silk.spec.mjs: edit the spec, then run `pnpm generate`.
  // A sheet of silk rippling in slow folds with a sliding sheen; the pointer dents it, holding sends a wave.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSilk } from '@uispace/scenes/silk'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createSilk({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'silk', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="silk" data-us="" bind:this={root} class={className}>
  <canvas data-slot="silk-canvas" aria-hidden="true"></canvas>
  <div data-slot="silk-content">{@render children?.()}</div>
</div>
