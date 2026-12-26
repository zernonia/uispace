<script lang="ts">
  // Generated from registry/status/status.spec.mjs: edit the spec, then run `pnpm generate`.
  // A live dot and label for operational, degraded, down and maintenance states.
  import { onMount, untrack } from 'svelte'
  import { createStatus, type StatusKind } from '@uispace/core/status'

  let { status, label, class: className }: {
    status?: StatusKind
    label?: string
    class?: string
  } = $props()

  const controller = createStatus({
    status: untrack(() => status),
    label: untrack(() => label),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setStatus(status))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'status', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="status" data-us="" bind:this={root} data-status={view.status} class={className}>
  <span data-slot="status-dot" aria-hidden="true"></span>
  <span data-slot="status-label">{view.text}</span>
</span>
