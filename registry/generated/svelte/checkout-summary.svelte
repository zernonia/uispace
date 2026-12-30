<script lang="ts">
  // Generated from registry/checkout-summary/checkout-summary.spec.mjs: edit the spec, then run `pnpm generate`.
  // Checkout on one screen: delivery choices beside the order, a total that includes the chosen delivery, and Place order turning into a drawn tick.
  import { onMount, untrack } from 'svelte'
  import { createCheckoutSummary, type CheckoutLine, type Delivery } from '@uispace/core/blocks/checkout-summary'

  import { Radio, RadioGroup } from '@ui-sdk/svelte/radio'

  let { lines, deliveries, currency, tax, onplace, class: className }: {
    lines: CheckoutLine[]
    deliveries: Delivery[]
    currency?: string
    tax?: number
    onplace?: (event: { total: number; delivery: string }) => void
    class?: string
  } = $props()

  const controller = createCheckoutSummary({
    lines: untrack(() => lines),
    deliveries: untrack(() => deliveries),
    currency: untrack(() => currency),
    tax: untrack(() => tax),
    onPlace: (event) => onplace?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setLines(lines))
  $effect(() => controller.setDeliveries(deliveries))
  $effect(() => controller.setCurrency(currency))
  $effect(() => controller.setTax(tax))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'checkout-summary', controller: controller, agent: {'actions':{'delivery':'Choose a delivery option: pass its id.','place':'Place the order with the chosen delivery.','reset':'Start the checkout again.'},'confirm':{'place':'Place the order with the chosen delivery.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="checkout-summary" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="checkout-summary-grid" data-done={view.done ? '' : undefined}>
    <div data-slot="checkout-summary-main">
      {#if !view.done}
        <div data-slot="checkout-summary-form">
          <h2>Delivery</h2>
          <div data-slot="checkout-summary-address">
            <b>Ada Lovelace</b>
            <span>12 Rua da Rosa, 1200-385 Lisbon, Portugal</span>
            <button type="button">Change</button>
          </div>
          <RadioGroup data-part="checkout-summary-options" data-variant="tiles" aria-label="Delivery speed" value={view.deliveryPick} onValueChange={($value: any) => controller.delivery($value)}>
            {#each view.deliveries as d (d.id)}
              <Radio value={d.id} disabled={view.busy}>
                <i aria-hidden="true"></i>
                <span><b>{d.label}</b><small>{d.days}</small></span>
                <span>{d.money}</span>
              </Radio>
            {/each}
          </RadioGroup>
          <button type="button" data-slot="checkout-summary-place" data-agent-confirm="Place the order with the chosen delivery." data-busy={view.busy ? '' : undefined} onclick={() => controller.place()}>{view.button}</button>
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
            <b>{view.order}</b>
             arrives 
            {view.when}
            . A receipt is on its way.
          </p>
          <button type="button" data-slot="button" data-variant="outline" data-size="sm" onclick={() => controller.reset()}>Back to checkout</button>
        </div>
      {/if}
    </div>
    <aside data-slot="checkout-summary-order">
      <h3>Your order</h3>
      <ul>
        {#each view.lines as x (x.id)}
          <li style:--i={x.i} style:--hue={x.hue}>
            <span data-slot="checkout-summary-thumb" aria-hidden="true">
              {#if x.image}
                <img data-slot="checkout-summary-image" alt="" draggable="false" decoding="async" src={x.image} />
              {/if}
              {x.mark}
              <small>{x.qty}</small>
            </span>
            <span><b>{x.name}</b><small>{x.variant}</small></span>
            <span>{x.money}</span>
          </li>
        {/each}
      </ul>
      <dl>
        <div><dt>Subtotal</dt><dd>{view.sub}</dd></div>
        <div>
          <dt>Delivery</dt>
          <dd data-slot="checkout-summary-tick">{view.ship}</dd>
        </div>
        <div><dt>Tax</dt><dd>{view.tax}</dd></div>
        <div data-slot="checkout-summary-total"><dt>Total</dt><dd aria-live="polite">{view.total}</dd></div>
      </dl>
    </aside>
  </div>
</section>
