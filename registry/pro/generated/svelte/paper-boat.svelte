<script lang="ts">
  // Generated from registry/pro/paper-boat/paper-boat.spec.mjs: edit the spec, then run `pnpm generate`.
  // A folded paper boat bobbing on a rainy puddle with rings spreading where drops land; rain falls under the pointer and a click rocks the boat.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createPaperBoat } from '@uispace/pro/paper-boat'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createPaperBoat({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'paper-boat', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="paper-boat" data-us="" bind:this={root} class={className}>
  <canvas data-slot="paper-boat-canvas" aria-hidden="true"></canvas>
  <div data-slot="paper-boat-content">{@render children?.()}</div>
</div>
