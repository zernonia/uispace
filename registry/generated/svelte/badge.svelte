<script lang="ts">
  // Generated from registry/badge/badge.spec.mjs: edit the spec, then run `pnpm generate`.
  // A small label for status, counts and tags.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createBadge, type BadgeVariant } from '@uispace/core/badge'

  let { variant, children, class: className }: {
    variant?: BadgeVariant
    children?: Snippet
    class?: string
  } = $props()

  const controller = createBadge({
    variant: untrack(() => variant),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setVariant(variant))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'badge', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="badge" data-us="" bind:this={root} data-variant={view.variant ?? 'default'} class={className}>{@render children?.()}</span>
