<script lang="ts">
  // Generated from registry/pro/metaballs/metaballs.spec.mjs: edit the spec, then run `pnpm generate`.
  // A WebGL background of liquid blobs that drift and merge; one follows the pointer and pulls the rest in.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createMetaballs } from '@uispace/pro/metaballs'

  let { colors, children, class: className }: {
    colors?: string[]
    children?: Snippet
    class?: string
  } = $props()

  const controller = createMetaballs({
    colors: untrack(() => colors),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'metaballs', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="metaballs" data-us="" bind:this={root} class={className}>
  <canvas data-slot="metaballs-canvas" aria-hidden="true"></canvas>
  <div data-slot="metaballs-content">{@render children?.()}</div>
</div>
