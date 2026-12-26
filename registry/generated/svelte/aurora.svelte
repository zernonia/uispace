<script lang="ts">
  // Generated from registry/aurora/aurora.spec.mjs: edit the spec, then run `pnpm generate`.
  // A WebGL background of slow, folded colour curtains that lean toward the pointer. Content sits on top.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createAurora } from '@uispace/scenes/aurora'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createAurora({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'aurora', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="aurora" data-us="" bind:this={root} class={className}>
  <canvas data-slot="aurora-canvas" aria-hidden="true"></canvas>
  <div data-slot="aurora-content">{@render children?.()}</div>
</div>
