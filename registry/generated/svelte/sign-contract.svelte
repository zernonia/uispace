<script lang="ts">
  // Generated from registry/sign-contract/sign-contract.spec.mjs: edit the spec, then run `pnpm generate`.
  // Sign a contract: read the terms, sign the pad (Sign waits for a signature) and it is marked signed.
  import { onMount, untrack } from 'svelte'
  import { createSignContract } from '@uispace/core/blocks/sign-contract'
  import Status from './status.svelte'
  import Steps from './steps.svelte'
  import SignaturePad from './signature-pad.svelte'

  let { heading, subheading, title, terms, signer, onsign, class: className }: {
    heading?: string
    subheading?: string
    title: string
    terms?: string[]
    signer?: string
    onsign?: (event: { name: string; signature: string }) => void
    class?: string
  } = $props()

  const controller = createSignContract({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    title: untrack(() => title),
    terms: untrack(() => terms),
    signer: untrack(() => signer),
    onSign: (event) => onsign?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setTitle(title))
  $effect(() => controller.setTerms(terms))
  $effect(() => controller.setSigner(signer))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sign-contract', controller: controller, agent: {'actions':{'sign':'Sign the contract with the signature on the pad.'},'confirm':{'sign':'Sign the contract with the signature on the pad.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="sign-contract" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <article data-slot="sign-contract-card">
    <header>
      <h3>{view.title}</h3>
      <Status status={view.status} label={view.statusLabel} />
    </header>
    <Steps items={view.steps} current={view.current} />
    <ol data-slot="sign-contract-terms">
      {#each view.terms as t (t.id)}
        <li>{t.t}</li>
      {/each}
    </ol>
    <div data-slot="sign-contract-pad" data-signed={view.signed ? '' : undefined}>
      <SignaturePad onchange={($event) => controller.drawn($event.empty, $event.dataUrl)} />
      <small>Sign as {view.signer}</small>
    </div>
    <div data-slot="block-actions">
      <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Sign the contract with the signature on the pad." disabled={!view.canSign} onclick={() => controller.sign()}>{view.signed ? 'Signed' : 'Sign'}</button>
    </div>
  </article>
</section>
