<script lang="ts">
  // Generated from registry/pro/dna-helix/dna-helix.spec.mjs: edit the spec, then run `pnpm generate`.
  // A double helix of glossy beads and rungs; the pointer tilts it and holding unwinds it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createDnaHelix } from '@uispace/pro/dna-helix'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createDnaHelix({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dna-helix', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="dna-helix" data-us="" bind:this={root} class={className}>
  <canvas data-slot="dna-helix-canvas" aria-hidden="true"></canvas>
  <div data-slot="dna-helix-content">{@render children?.()}</div>
</div>
