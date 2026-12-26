<script lang="ts">
  // Generated from registry/api-explorer/api-explorer.spec.mjs: edit the spec, then run `pnpm generate`.
  // An API explorer: pick an endpoint, Send, and see the request and the JSON that comes back.
  import { onMount, untrack } from 'svelte'
  import { createApiExplorer, type Endpoint } from '@uispace/core/blocks/api-explorer'
  import NativeSelect from './native-select.svelte'
  import Spinner from './spinner.svelte'
  import CodeBlock from './code-block.svelte'
  import JsonViewer from './json-viewer.svelte'

  let { heading, subheading, endpoints, base, onsend, class: className }: {
    heading?: string
    subheading?: string
    endpoints: Endpoint[]
    base?: string
    onsend?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createApiExplorer({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    endpoints: untrack(() => endpoints),
    base: untrack(() => base),
    onSend: (event) => onsend?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setEndpoints(endpoints))
  $effect(() => controller.setBase(base))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'api-explorer', controller: controller, agent: {'actions':{'pick':'Choose an endpoint: pass its id.','send':'Send the request for the chosen endpoint and show the response.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="api-explorer" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="api-explorer-bar">
    <NativeSelect options={view.options} value={view.id} onvaluechange={($event) => controller.pick($event.value)} />
    <button type="button" data-slot="button" data-variant="solid" disabled={view.loading} onclick={() => controller.send()}>
      {#if view.loading}
        <Spinner size="sm" label="Sending" />
      {/if}
      Send
    </button>
    <span data-slot="block-note" aria-live="polite">{view.status}</span>
  </div>
  <div data-slot="api-explorer-grid">
    <CodeBlock filename="request.sh" code={view.code} />
    {#if view.sent}
      <JsonViewer label="response" data={view.response} expand={2} />
    {:else}
      <p data-slot="api-explorer-empty">{view.label} — press Send to see the response.</p>
    {/if}
  </div>
</section>
