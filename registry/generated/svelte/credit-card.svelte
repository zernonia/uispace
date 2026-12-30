<script lang="ts">
  // Generated from registry/credit-card/credit-card.spec.mjs: edit the spec, then run `pnpm generate`.
  // A card preview that tilts toward the pointer with a sheen, shows the brand, and flips to show the security code.
  import { onMount, untrack } from 'svelte'
  import { createCreditCard } from '@uispace/core/credit-card'

  let { number, name, expiry, cvc, flipped, class: className }: {
    number?: string
    name?: string
    expiry?: string
    cvc?: string
    flipped?: boolean
    class?: string
  } = $props()

  const controller = createCreditCard({
    number: untrack(() => number),
    name: untrack(() => name),
    expiry: untrack(() => expiry),
    cvc: untrack(() => cvc),
    flipped: untrack(() => flipped),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setNumber(number))
  $effect(() => controller.setName(name))
  $effect(() => controller.setExpiry(expiry))
  $effect(() => controller.setCvc(cvc))
  $effect(() => controller.setFlipped(flipped))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'credit-card', controller: controller, agent: {'actions':{'flip':'Turn the card over, to the security code or back.'},'secret':['number','expiry','cvc']} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="credit-card" data-us="" bind:this={root} data-flipped={view.flipped ? '' : undefined} data-brand={view.brand} class={className}>
  <div data-slot="credit-card-inner">
    <div data-slot="credit-card-front" aria-hidden={view.flipped ? 'true' : 'false'}>
      <span data-slot="credit-card-chip" aria-hidden="true"></span>
      <span data-slot="credit-card-brand">{view.brand}</span>
      <span data-slot="credit-card-number">{view.number}</span>
      <div data-slot="credit-card-row">
        <span data-slot="credit-card-name">{view.name}</span>
        <span data-slot="credit-card-expiry">{view.expiry}</span>
      </div>
      <span data-slot="credit-card-glare" aria-hidden="true"></span>
    </div>
    <div data-slot="credit-card-back" aria-hidden={view.flipped ? 'false' : 'true'}>
      <span data-slot="credit-card-stripe" aria-hidden="true"></span>
      <div data-slot="credit-card-signature"><span data-slot="credit-card-cvc">{view.cvc}</span></div>
    </div>
  </div>
  <button type="button" data-slot="credit-card-flip" onclick={() => controller.flip()}>{view.flipped ? 'Show front' : 'Show back'}</button>
</div>
