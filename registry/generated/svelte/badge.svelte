<script lang="ts">
  // Generated from registry/badge/badge.spec.mjs: edit the spec, then run `pnpm generate`.
  // A small label for status, counts and tags.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createBadge, type BadgeVariant } from '@uiverse/core/badge'

  let { variant, children }: {
    variant?: BadgeVariant
    children?: Snippet
  } = $props()

  const controller = createBadge({
    variant: untrack(() => variant),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setVariant(variant))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="badge" bind:this={root} data-variant={state.variant ?? 'default'}>{@render children?.()}</span>
