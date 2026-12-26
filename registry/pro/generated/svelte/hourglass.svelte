<script lang="ts">
  // Generated from registry/pro/hourglass/hourglass.spec.mjs: edit the spec, then run `pnpm generate`.
  // Sand pouring in a thin stream from one bulb to the other as a pile grows below; a click flips the glass with a spin.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createHourglass } from '@uispace/pro/hourglass'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createHourglass({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hourglass', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="hourglass" data-us="" bind:this={root} class={className}>
  <canvas data-slot="hourglass-canvas" aria-hidden="true"></canvas>
  <div data-slot="hourglass-content">{@render children?.()}</div>
</div>
