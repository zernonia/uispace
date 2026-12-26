<script lang="ts">
  // Generated from registry/pro/gel-button/gel-button.spec.mjs: edit the spec, then run `pnpm generate`.
  // A glossy pill of coloured gel with light swirling inside, swelling toward the pointer and squashing when pressed.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createGelButton } from '@uispace/pro/gel-button'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createGelButton({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'gel-button', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="gel-button" data-us="" bind:this={root} class={className}>
  <canvas data-slot="gel-button-canvas" aria-hidden="true"></canvas>
  <div data-slot="gel-button-content">{@render children?.()}</div>
</div>
