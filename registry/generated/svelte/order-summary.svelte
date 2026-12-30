<script lang="ts">
  // Generated from registry/order-summary/order-summary.spec.mjs: edit the spec, then run `pnpm generate`.
  // An order summary whose totals follow the quantities as they step up and down; lines can be removed, a promo code takes its discount off, and shipping turns free past a threshold.
  import { onMount, untrack } from 'svelte'
  import { createOrderSummary, type OrderLine } from '@uispace/core/order-summary'

  let { lines, currency, freeOver, shipping, codes, oncheckout, class: className }: {
    lines: OrderLine[]
    currency?: string
    freeOver?: number
    shipping?: number
    codes?: Record<string, number>
    oncheckout?: (event: { total: number }) => void
    class?: string
  } = $props()

  const controller = createOrderSummary({
    lines: untrack(() => lines),
    currency: untrack(() => currency),
    freeOver: untrack(() => freeOver),
    shipping: untrack(() => shipping),
    codes: untrack(() => codes),
    onCheckout: (event) => oncheckout?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setLines(lines))
  $effect(() => controller.setCurrency(currency))
  $effect(() => controller.setFreeOver(freeOver))
  $effect(() => controller.setShipping(shipping))
  $effect(() => controller.setCodes(codes))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'order-summary', controller: controller, agent: {'actions':{'inc':'Add one of a line: pass its id.','dec':'Take one off a line: pass its id.','remove':'Remove a line from the order: pass its id.','type':'Write a promo code in the field: pass the code.','apply':'Apply the promo code in the field.','clearCode':'Take the promo code off.','checkout':'Check out with the order as it is.'},'confirm':{'checkout':'Check out with the order as it is.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="order-summary" data-us="" bind:this={root} class={className}>
  <header data-slot="order-summary-head"><h3>Your order</h3><small>{view.count}</small></header>
  <ul data-slot="order-summary-lines">
    {#each view.lines as x (x.id)}
      <li data-slot="order-summary-line" style:--hue={x.hue} style:--i={x.i}>
        <span data-slot="order-summary-thumb" aria-hidden="true">
          {#if x.image}
            <img data-slot="order-summary-image" alt="" draggable="false" decoding="async" src={x.image} />
          {/if}
          {x.initial}
        </span>
        <span data-slot="order-summary-what"><b>{x.name}</b><small>{x.variant}</small></span>
        <span data-slot="order-summary-qty" role="group" aria-label={'Quantity of ' + x.name}>
          <button type="button" aria-label="Fewer" disabled={x.one} onclick={() => controller.dec(x.id)}>−</button>
          <output aria-live="polite">{x.qty}</output>
          <button type="button" aria-label="More" onclick={() => controller.inc(x.id)}>+</button>
        </span>
        <b data-slot="order-summary-price">{x.total}</b>
        <button type="button" data-slot="order-summary-remove" aria-label={'Remove ' + x.name} onclick={() => controller.remove(x.id)}>×</button>
      </li>
    {/each}
  </ul>
  {#if view.empty}
    <p data-slot="order-summary-empty">Your bag is empty.</p>
  {/if}
  {#if view.nudge}
    <div data-slot="order-summary-free" style:--pct={view.freePct}>
      <small>{view.nudge}</small>
      <span aria-hidden="true"></span>
    </div>
  {/if}
  <div data-slot="order-summary-promo" data-bad={view.bad ? '' : undefined}>
    <input data-slot="order-summary-code" placeholder="Promo code" aria-label="Promo code" autocomplete="off" />
    <button type="button" data-slot="button" data-variant="outline" onclick={() => controller.apply()}>Apply</button>
  </div>
  <dl data-slot="order-summary-totals">
    <div><dt>Subtotal</dt><dd>{view.subtotal}</dd></div>
    {#if view.hasDiscount}
      <div data-slot="order-summary-discount">
        <dt>
          Code 
          {view.code}

          <button type="button" aria-label="Remove code" onclick={() => controller.clearCode()}>×</button>
        </dt>
        <dd>{view.discount}</dd>
      </div>
    {/if}
    <div><dt>Shipping</dt><dd>{view.shipping}</dd></div>
    <div data-slot="order-summary-total"><dt>Total</dt><dd aria-live="polite">{view.total}</dd></div>
  </dl>
  <button type="button" data-slot="button" data-variant="solid" data-size="lg" data-agent-confirm="Check out with the order as it is." disabled={view.empty} onclick={() => controller.checkout()}>Check out</button>
</section>
