<script lang="ts">
  // Generated from registry/pro/lighthouse/lighthouse.spec.mjs: edit the spec, then run `pnpm generate`.
  // A striped lighthouse on a rock at night, its beam sweeping through sea spray over a rolling sea; the pointer turns the view and a click flashes the lamp.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createLighthouse } from '@uispace/pro/lighthouse'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createLighthouse({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'lighthouse', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="lighthouse" data-us="" bind:this={root} class={className}>
  <canvas data-slot="lighthouse-canvas" aria-hidden="true"></canvas>
  <div data-slot="lighthouse-content">{@render children?.()}</div>
</div>
