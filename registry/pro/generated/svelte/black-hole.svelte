<script lang="ts">
  // Generated from registry/pro/black-hole/black-hole.spec.mjs: edit the spec, then run `pnpm generate`.
  // A black hole whose accretion disk bends over and under its shadow; the pointer tilts the view, holding feeds it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createBlackHole } from '@uispace/pro/black-hole'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createBlackHole({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'black-hole', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="black-hole" data-us="" bind:this={root} class={className}>
  <canvas data-slot="black-hole-canvas" aria-hidden="true"></canvas>
  <div data-slot="black-hole-content">{@render children?.()}</div>
</div>
