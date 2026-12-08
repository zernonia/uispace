<script lang="ts">
  // Generated from registry/clipboard/clipboard.spec.mjs: edit the spec, then run `pnpm generate`.
  // A value (a command, a key, a link) with a copy button whose icon morphs into a check.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createClipboard } from '@uiverse/core/clipboard'

  let { value, oncopied }: {
    value: string
    oncopied?: (event: { value: string }) => void
  } = $props()

  const controller = createClipboard({
    value: untrack(() => value),
    onCopy: (event) => oncopied?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="clipboard" bind:this={root} data-copied={state.copied ? '' : undefined}>
  <code data-slot="clipboard-value">{state.value}</code>
  <button type="button" data-slot="clipboard-button" aria-label={state.label} onclick={() => controller.copy()}><span data-slot="clipboard-icon" aria-hidden="true"></span></button>
  <span data-slot="clipboard-status" aria-live="polite">{state.copied ? 'Copied' : ''}</span>
</div>
