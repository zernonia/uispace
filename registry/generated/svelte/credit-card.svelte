<script lang="ts">
  // Generated from registry/credit-card/credit-card.spec.mjs: edit the spec, then run `pnpm generate`.
  // A card preview that tilts toward the pointer with a sheen, shows the brand, and flips to show the security code.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createCreditCard } from '@uiverse/core/credit-card'

  let { number, name, expiry, cvc, flipped }: {
    number?: string
    name?: string
    expiry?: string
    cvc?: string
    flipped?: boolean
  } = $props()

  const controller = createCreditCard({
    number: untrack(() => number),
    name: untrack(() => name),
    expiry: untrack(() => expiry),
    cvc: untrack(() => cvc),
    flipped: untrack(() => flipped),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setNumber(number))
  $effect(() => controller.setName(name))
  $effect(() => controller.setExpiry(expiry))
  $effect(() => controller.setCvc(cvc))
  $effect(() => controller.setFlipped(flipped))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="credit-card" bind:this={root} data-flipped={state.flipped ? '' : undefined} data-brand={state.brand}>
  <div data-slot="credit-card-inner">
    <div data-slot="credit-card-front" aria-hidden={state.flipped ? 'true' : 'false'}>
      <span data-slot="credit-card-chip" aria-hidden="true"></span>
      <span data-slot="credit-card-brand">{state.brand}</span>
      <span data-slot="credit-card-number">{state.number}</span>
      <div data-slot="credit-card-row">
        <span data-slot="credit-card-name">{state.name}</span>
        <span data-slot="credit-card-expiry">{state.expiry}</span>
      </div>
      <span data-slot="credit-card-glare" aria-hidden="true"></span>
    </div>
    <div data-slot="credit-card-back" aria-hidden={state.flipped ? 'false' : 'true'}>
      <span data-slot="credit-card-stripe" aria-hidden="true"></span>
      <div data-slot="credit-card-signature"><span data-slot="credit-card-cvc">{state.cvc}</span></div>
    </div>
  </div>
  <button type="button" data-slot="credit-card-flip" onclick={() => controller.flip()}>{state.flipped ? 'Show front' : 'Show back'}</button>
</div>
