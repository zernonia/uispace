<script lang="ts">
  // Generated from registry/pro/light-ribbons/light-ribbons.spec.mjs: edit the spec, then run `pnpm generate`.
  // Silky ribbons of light weaving and twisting; they bend toward the pointer and dance while held.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createLightRibbons } from '@uispace/pro/light-ribbons'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createLightRibbons({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'light-ribbons', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="light-ribbons" data-us="" bind:this={root} class={className}>
  <canvas data-slot="light-ribbons-canvas" aria-hidden="true"></canvas>
  <div data-slot="light-ribbons-content">{@render children?.()}</div>
</div>
