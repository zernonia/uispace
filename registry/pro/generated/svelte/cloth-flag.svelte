<script lang="ts">
  // Generated from registry/pro/cloth-flag/cloth-flag.spec.mjs: edit the spec, then run `pnpm generate`.
  // A silk banner pinned to its pole, rippling in a wind the pointer sets; holding down gusts.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createClothFlag } from '@uispace/pro/cloth-flag'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createClothFlag({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'cloth-flag', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="cloth-flag" data-us="" bind:this={root} class={className}>
  <canvas data-slot="cloth-flag-canvas" aria-hidden="true"></canvas>
  <div data-slot="cloth-flag-content">{@render children?.()}</div>
</div>
