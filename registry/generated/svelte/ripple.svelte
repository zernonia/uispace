<script lang="ts">
  // Generated from registry/ripple/ripple.spec.mjs: edit the spec, then run `pnpm generate`.
  // Wrap a button: each press sends a ripple out from the point you pressed.
  import { onMount, type Snippet } from 'svelte'
  import { createRipple } from '@uispace/core/ripple'

  let { children, class: className }: {
    children?: Snippet
    class?: string
  } = $props()

  const controller = createRipple({
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'ripple', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="ripple" data-us="" bind:this={root} class={className}>
  {@render children?.()}
  <span data-slot="ripple-layer" aria-hidden="true"></span>
</span>
