<script lang="ts">
  // Generated from registry/clipboard/clipboard.spec.mjs: edit the spec, then run `pnpm generate`.
  // A value (a command, a key, a link) with a copy button whose icon morphs into a check.
  import { onMount, untrack } from 'svelte'
  import { createClipboard } from '@uispace/core/clipboard'

  let { value, oncopied, class: className }: {
    value: string
    oncopied?: (event: { value: string }) => void
    class?: string
  } = $props()

  const controller = createClipboard({
    value: untrack(() => value),
    onCopy: (event) => oncopied?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'clipboard', controller: controller, agent: {'actions':{'copy':'Copy the value to the clipboard.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="clipboard" data-us="" bind:this={root} data-copied={view.copied ? '' : undefined} class={className}>
  <code data-slot="clipboard-value">{view.value}</code>
  <button type="button" data-slot="clipboard-button" aria-label={view.label} onclick={() => controller.copy()}><span data-slot="clipboard-icon" aria-hidden="true"></span></button>
  <span data-slot="clipboard-status" aria-live="polite">{view.copied ? 'Copied' : ''}</span>
</div>
