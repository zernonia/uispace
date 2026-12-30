<script lang="ts">
  // Generated from registry/ticket-checkout/ticket-checkout.spec.mjs: edit the spec, then run `pnpm generate`.
  // Ticket checkout: the card fills in as you type and turns over for the security code; paying swaps it for your ticket.
  import { onMount, untrack } from 'svelte'
  import { createTicketCheckout } from '@uispace/core/blocks/ticket-checkout'
  import EventTicket from './event-ticket.svelte'
  import CreditCard from './credit-card.svelte'

  let { heading, subheading, event, date, venue, price, currency, seat, onpay, class: className }: {
    heading?: string
    subheading?: string
    event: string
    date: string
    venue: string
    price: number
    currency?: string
    seat?: string
    onpay?: (event: { name: string; total: number }) => void
    class?: string
  } = $props()

  const controller = createTicketCheckout({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    event: untrack(() => event),
    date: untrack(() => date),
    venue: untrack(() => venue),
    price: untrack(() => price),
    currency: untrack(() => currency),
    seat: untrack(() => seat),
    onPay: (event) => onpay?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setEvent(event))
  $effect(() => controller.setDate(date))
  $effect(() => controller.setVenue(venue))
  $effect(() => controller.setPrice(price))
  $effect(() => controller.setCurrency(currency))
  $effect(() => controller.setSeat(seat))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'ticket-checkout', controller: controller, agent: {'actions':{'pay':'Pay for the ticket with the card details in the form.'},'confirm':{'pay':'Pay for the ticket with the card details in the form.'},'secret':['number','expiry','cvc']} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="ticket-checkout" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="ticket-checkout-grid">
    <article data-slot="block-panel" data-panel="pay">
      <header data-slot="block-panel-head"><h3>Payment</h3></header>
      <form data-slot="ticket-checkout-form" novalidate>
        <p data-slot="ticket-checkout-item">
          <b>{view.event}</b>
          <small>{view.date} · {view.venue}</small>
          <span>{view.money}</span>
        </p>
        <label>
          Name on card
          <input data-slot="input" name="name" autocomplete="cc-name" placeholder="Ada Lovelace" disabled={view.paid} />
        </label>
        <label>
          Card number
          <input data-slot="input" name="number" inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242" disabled={view.paid} />
        </label>
        <div>
          <label>
            Expiry
            <input data-slot="input" name="expiry" inputmode="numeric" autocomplete="cc-exp" placeholder="MM/YY" disabled={view.paid} />
          </label>
          <label>
            CVC
            <input data-slot="input" name="cvc" inputmode="numeric" autocomplete="cc-csc" placeholder="123" disabled={view.paid} />
          </label>
        </div>
        {#if view.error}
          <p data-slot="ticket-checkout-error" role="alert">{view.error}</p>
        {/if}
        <button type="submit" data-slot="button" data-variant="solid" data-agent-confirm="Pay for the ticket with the card details in the form." disabled={view.paid}>{view.payLabel}</button>
      </form>
    </article>
    <div data-slot="ticket-checkout-stage" aria-live="polite">
      {#if view.paid}
        <EventTicket event={view.event} date={view.date} venue={view.venue} seat={view.seat} holder={view.holder} code={view.code} />
      {:else}
        <CreditCard number={view.number} name={view.name} expiry={view.expiry} cvc={view.cvc} flipped={view.flipped} />
      {/if}
    </div>
  </div>
</section>
