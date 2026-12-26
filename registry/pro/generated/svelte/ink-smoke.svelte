<script lang="ts">
  // Generated from registry/pro/ink-smoke/ink-smoke.spec.mjs: edit the spec, then run `pnpm generate`.
  // Coloured ink curling through water from folded noise; the pointer stirs it, holding pours more.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createInkSmoke } from '@uispace/pro/ink-smoke'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createInkSmoke({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'ink-smoke', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="ink-smoke" data-us="" bind:this={root} class={className}>
  <canvas data-slot="ink-smoke-canvas" aria-hidden="true"></canvas>
  <div data-slot="ink-smoke-content">{@render children?.()}</div>
</div>
