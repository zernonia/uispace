<script lang="ts">
  // Generated from registry/ripple/ripple.spec.mjs: edit the spec, then run `pnpm generate`.
  // Wrap a button: each press sends a ripple out from the point you pressed.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createRipple } from '@uiverse/core/ripple'

  let { children }: {
    children?: Snippet
  } = $props()

  const controller = createRipple({
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="ripple" bind:this={root}>
  {@render children?.()}
  <span data-slot="ripple-layer" aria-hidden="true"></span>
</span>
