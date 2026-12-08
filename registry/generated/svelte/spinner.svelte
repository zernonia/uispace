<script lang="ts">
  // Generated from registry/spinner/spinner.spec.mjs: edit the spec, then run `pnpm generate`.
  // A loading indicator, announced to screen readers by its label.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSpinner } from '@uiverse/core/spinner'

  let { size, label }: {
    size?: 'sm' | 'md' | 'lg'
    label?: string
  } = $props()

  const controller = createSpinner({
    size: untrack(() => size),
    label: untrack(() => label),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSize(size))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span role="status" data-slot="spinner" bind:this={root} data-size={state.size ?? 'md'}>
  <span data-slot="spinner-ring" aria-hidden="true"></span>
  <span data-slot="spinner-label">{state.label ?? 'Loading…'}</span>
</span>
