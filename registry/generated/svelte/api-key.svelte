<script lang="ts">
  // Generated from registry/api-key/api-key.spec.mjs: edit the spec, then run `pnpm generate`.
  // An API key field: masked until revealed, copied with a tick, and rolled into a new key whose characters scramble into place.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createApiKey } from '@uiverse/core/api-key'

  let { value, name, created, keyPrefix, onrotate, oncopy }: {
    value: string
    name?: string
    created?: string
    keyPrefix?: string
    onrotate?: (event: { value: string }) => void
    oncopy?: (event: { value: string }) => void
  } = $props()

  const controller = createApiKey({
    value: untrack(() => value),
    name: untrack(() => name),
    created: untrack(() => created),
    keyPrefix: untrack(() => keyPrefix),
    onRotate: (event) => onrotate?.(event),
    onCopy: (event) => oncopy?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setName(name))
  $effect(() => controller.setCreated(created))
  $effect(() => controller.setKeyPrefix(keyPrefix))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="api-key" bind:this={root} data-rolling={state.rolling ? '' : undefined}>
  <div data-slot="api-key-head">
    <b>{state.name}</b>
    {#if state.created}
      <small>{state.created}</small>
    {/if}
  </div>
  <div data-slot="api-key-field">
    <code data-slot="api-key-value" data-shown={state.shown ? '' : undefined}>{state.display}</code>
    <button type="button" data-slot="api-key-reveal" aria-label={state.toggle} aria-pressed={state.shown ? 'true' : 'false'} onclick={() => controller.reveal()}></button>
    <button type="button" data-slot="api-key-copy" data-copied={state.copied ? '' : undefined} onclick={() => controller.copy()}><span aria-live="polite">{state.copyLabel}</span></button>
  </div>
  <button type="button" data-slot="api-key-rotate" onclick={() => controller.rotate()}>Roll a new key</button>
</div>
