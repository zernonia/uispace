<script lang="ts">
  // Generated from registry/api-key/api-key.spec.mjs: edit the spec, then run `pnpm generate`.
  // An API key field: masked until revealed, copied with a tick, and rolled into a new key whose characters scramble into place.
  import { onMount, untrack } from 'svelte'
  import { createApiKey } from '@uispace/core/api-key'

  let { value, name, created, keyPrefix, onrotate, oncopy, class: className }: {
    value: string
    name?: string
    created?: string
    keyPrefix?: string
    onrotate?: (event: { previous: string }) => void
    oncopy?: (event: { value: string }) => void
    class?: string
  } = $props()

  const controller = createApiKey({
    value: untrack(() => value),
    name: untrack(() => name),
    created: untrack(() => created),
    keyPrefix: untrack(() => keyPrefix),
    onRotate: (event) => onrotate?.(event),
    onCopy: (event) => oncopy?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setName(name))
  $effect(() => controller.setCreated(created))
  $effect(() => controller.setKeyPrefix(keyPrefix))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'api-key', controller: controller, agent: {'actions':{'reveal':'Show or mask the key.','copy':'Copy the key to the clipboard.','rotate':'Replace the API key with a new one. The old key stops being shown.'},'confirm':{'rotate':'Replace the API key with a new one.'},'secret':['display']} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="api-key" data-us="" bind:this={root} data-rolling={view.rolling ? '' : undefined} class={className}>
  <div data-slot="api-key-head">
    <b>{view.name}</b>
    {#if view.created}
      <small>{view.created}</small>
    {/if}
  </div>
  <div data-slot="api-key-field">
    <code data-slot="api-key-value" data-shown={view.shown ? '' : undefined}>{view.display}</code>
    <button type="button" data-slot="api-key-reveal" aria-label={view.toggle} aria-pressed={view.shown ? 'true' : 'false'} onclick={() => controller.reveal()}></button>
    <button type="button" data-slot="api-key-copy" data-copied={view.copied ? '' : undefined} onclick={() => controller.copy()}><span aria-live="polite">{view.copyLabel}</span></button>
  </div>
  <button type="button" data-slot="api-key-rotate" data-agent-confirm="Replace the API key with a new one." onclick={() => controller.rotate()}>Roll a new key</button>
</div>
