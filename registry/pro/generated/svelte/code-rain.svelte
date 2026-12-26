<script lang="ts">
  // Generated from registry/pro/code-rain/code-rain.spec.mjs: edit the spec, then run `pnpm generate`.
  // Columns of flickering glyphs falling, each led by a bright head; columns near the pointer glow, holding floods it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createCodeRain } from '@uispace/pro/code-rain'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createCodeRain({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'code-rain', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="code-rain" data-us="" bind:this={root} class={className}>
  <canvas data-slot="code-rain-canvas" aria-hidden="true"></canvas>
  <div data-slot="code-rain-content">{@render children?.()}</div>
</div>
