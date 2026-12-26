<script lang="ts">
  // Generated from registry/integration-hub/integration-hub.spec.mjs: edit the spec, then run `pnpm generate`.
  // An integration hub: switch integrations on and beams draw from them into your app.
  import { onMount, untrack } from 'svelte'
  import { createIntegrationHub, type Integration, type BeamNode } from '@uispace/core/blocks/integration-hub'
  import AnimatedBeam from './animated-beam.svelte'

  let { heading, subheading, integrations, hub, outputs, ontoggle, class: className }: {
    heading?: string
    subheading?: string
    integrations: Integration[]
    hub?: string
    outputs?: BeamNode[]
    ontoggle?: (event: { id: string; on: boolean }) => void
    class?: string
  } = $props()

  const controller = createIntegrationHub({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    integrations: untrack(() => integrations),
    hub: untrack(() => hub),
    outputs: untrack(() => outputs),
    onToggle: (event) => ontoggle?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setIntegrations(integrations))
  $effect(() => controller.setHub(hub))
  $effect(() => controller.setOutputs(outputs))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'integration-hub', controller: controller, agent: {'actions':{'toggle':'Switch an integration on or off: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="integration-hub" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="integration-hub-grid">
    <ul data-slot="integration-hub-list">
      {#each view.list as x (x.id)}
        <li>
          <span data-slot="integration-hub-icon" aria-hidden="true">{x.icon}</span>
          <div><b>{x.label}</b><small>{x.text}</small></div>
          <button type="button" role="switch" data-slot="integration-hub-switch" aria-checked={x.on ? 'true' : 'false'} aria-label={x.label2} onclick={() => controller.toggle(x.id)}><i></i></button>
        </li>
      {/each}
    </ul>
    <article data-slot="block-panel" data-panel="flow">
      <header data-slot="block-panel-head">
        <h3>Data flow</h3>
        <span data-slot="block-note" aria-live="polite">{view.count}</span>
      </header>
      <AnimatedBeam from={view.from} to={view.to} hub={view.hub} />
    </article>
  </div>
</section>
