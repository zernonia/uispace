<script lang="ts">
  // Generated from registry/checkout-summary/checkout-summary.spec.mjs: edit the spec, then run `pnpm generate`.
  // Checkout on one screen: delivery choices beside the order, a total that includes the chosen delivery, and Place order turning into a drawn tick.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createCheckoutSummary, type CheckoutLine, type Delivery } from '@uiverse/core/blocks/checkout-summary'

  let { lines, deliveries, currency, tax, onplace }: {
    lines: CheckoutLine[]
    deliveries: Delivery[]
    currency?: string
    tax?: number
    onplace?: (event: { total: number; delivery: string }) => void
  } = $props()

  const controller = createCheckoutSummary({
    lines: untrack(() => lines),
    deliveries: untrack(() => deliveries),
    currency: untrack(() => currency),
    tax: untrack(() => tax),
    onPlace: (event) => onplace?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setLines(lines))
  $effect(() => controller.setDeliveries(deliveries))
  $effect(() => controller.setCurrency(currency))
  $effect(() => controller.setTax(tax))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="checkout-summary" data-block bind:this={root} data-visible={state.visible ? '' : undefined}>
  <div data-slot="checkout-summary-grid" data-done={state.done ? '' : undefined}>
    <div data-slot="checkout-summary-main">
      {#if !state.done}
        <div data-slot="checkout-summary-form">
          <h2>Delivery</h2>
          <div data-slot="checkout-summary-address">
            <b>Ada Lovelace</b>
            <span>12 Rua da Rosa, 1200-385 Lisbon, Portugal</span>
            <button type="button">Change</button>
          </div>
          <div data-slot="checkout-summary-options" role="radiogroup" aria-label="Delivery speed">
            {#each state.deliveries as d (d.id)}
              <button type="button" role="radio" aria-checked={d.on ? 'true' : 'false'} disabled={state.busy} onclick={() => controller.delivery(d.id)}>
                <i aria-hidden="true"></i>
                <span><b>{d.label}</b><small>{d.days}</small></span>
                <span>{d.money}</span>
              </button>
            {/each}
          </div>
          <button type="button" data-slot="checkout-summary-place" data-busy={state.busy ? '' : undefined} onclick={() => controller.place()}>{state.button}</button>
        </div>
      {:else}
        <div data-slot="checkout-summary-done" role="status">
          <svg viewBox="0 0 52 52" aria-hidden="true">
            <circle cx="26" cy="26" r="24"></circle>
            <path d="M15 27l7 7 15-16"></path>
          </svg>
          <h2>Order placed</h2>
          <p>
            Order 
            <b>{state.order}</b>
             arrives 
            {state.when}
            . A receipt is on its way.
          </p>
          <button type="button" data-slot="button" data-variant="outline" data-size="sm" onclick={() => controller.reset()}>Back to checkout</button>
        </div>
      {/if}
    </div>
    <aside data-slot="checkout-summary-order">
      <h3>Your order</h3>
      <ul>
        {#each state.lines as x (x.id)}
          <li style:--i={x.i} style:--hue={x.hue}>
            <span data-slot="checkout-summary-thumb" aria-hidden="true">{x.mark}<small>{x.qty}</small></span>
            <span><b>{x.name}</b><small>{x.variant}</small></span>
            <span>{x.money}</span>
          </li>
        {/each}
      </ul>
      <dl>
        <div><dt>Subtotal</dt><dd>{state.sub}</dd></div>
        <div>
          <dt>Delivery</dt>
          <dd data-slot="checkout-summary-tick">{state.ship}</dd>
        </div>
        <div><dt>Tax</dt><dd>{state.tax}</dd></div>
        <div data-slot="checkout-summary-total"><dt>Total</dt><dd aria-live="polite">{state.total}</dd></div>
      </dl>
    </aside>
  </div>
</section>
