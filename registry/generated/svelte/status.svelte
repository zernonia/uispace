<script lang="ts">
  // Generated from registry/status/status.spec.mjs: edit the spec, then run `pnpm generate`.
  // A live dot and label for operational, degraded, down and maintenance states.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createStatus, type StatusKind } from '@uiverse/core/status'

  let { status, label }: {
    status?: StatusKind
    label?: string
  } = $props()

  const controller = createStatus({
    status: untrack(() => status),
    label: untrack(() => label),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setStatus(status))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="status" bind:this={root} data-status={state.status}>
  <span data-slot="status-dot" aria-hidden="true"></span>
  <span data-slot="status-label">{state.text}</span>
</span>
