<script lang="ts">
  // Generated from registry/alert/alert.spec.mjs: edit the spec, then run `pnpm generate`.
  // A callout with an optional icon, a title and a description, in five tones.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createAlert, type AlertVariant } from '@uiverse/core/alert'

  let { variant, icon, title, children }: {
    variant?: AlertVariant
    icon?: Snippet
    title?: Snippet
    children?: Snippet
  } = $props()

  const controller = createAlert({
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

<div role="alert" data-slot="alert" bind:this={root} data-variant={state.variant ?? 'default'}>
  <span data-slot="alert-icon" aria-hidden="true">{@render icon?.()}</span>
  <div data-slot="alert-title">{@render title?.()}</div>
  <div data-slot="alert-description">{@render children?.()}</div>
</div>
