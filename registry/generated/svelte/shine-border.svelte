<script lang="ts">
  // Generated from registry/shine-border/shine-border.spec.mjs: edit the spec, then run `pnpm generate`.
  // A light that runs around the border of whatever is inside.
  import { onMount, type Snippet } from 'svelte'
  import { createShineBorder } from '@uispace/core/shine-border'

  let { children, class: className }: {
    children?: Snippet
    class?: string
  } = $props()

  const controller = createShineBorder({
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'shine-border', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="shine-border" data-us="" bind:this={root} class={className}>
  <div data-slot="shine-border-content">{@render children?.()}</div>
</div>
