<script lang="ts">
  // Generated from registry/pricing-dial/pricing-dial.spec.mjs: edit the spec, then run `pnpm generate`.
  // Pricing on a dial: turn it to set the seats, flip monthly or yearly, and the price counts to the total.
  import { onMount, untrack } from 'svelte'
  import { createPricingDial } from '@uispace/core/blocks/pricing-dial'
  import AngleSlider from './angle-slider.svelte'
  import ToggleGroup from './toggle-group.svelte'
  import NumberTicker from './number-ticker.svelte'

  let { heading, subheading, perSeat, maxSeats, discount, currency, onchange, class: className }: {
    heading?: string
    subheading?: string
    perSeat: number
    maxSeats?: number
    discount?: number
    currency?: string
    onchange?: (event: { seats: number; yearly: boolean; total: number }) => void
    class?: string
  } = $props()

  const controller = createPricingDial({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    perSeat: untrack(() => perSeat),
    maxSeats: untrack(() => maxSeats),
    discount: untrack(() => discount),
    currency: untrack(() => currency),
    onChange: (event) => onchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setPerSeat(perSeat))
  $effect(() => controller.setMaxSeats(maxSeats))
  $effect(() => controller.setDiscount(discount))
  $effect(() => controller.setCurrency(currency))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'pricing-dial', controller: controller, agent: {'actions':{'billing':'Switch billing: pass [\'monthly\'] or [\'yearly\'].'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="pricing-dial" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="pricing-dial-card">
    <div data-slot="pricing-dial-knob">
      <AngleSlider value={view.angle} step={6} onvaluechange={($event) => controller.dial($event.value)} />
      <b aria-live="polite">{view.seatText}</b>
    </div>
    <div data-slot="pricing-dial-price">
      <ToggleGroup items={view.billing} value={view.billingValue} onvaluechange={($event) => controller.billing($event.value)} />
      <p>
        <NumberTicker value={view.total} format={view.format} />
        <small>/month</small>
      </p>
      <small>{view.per}</small>
      <small data-slot="pricing-dial-save">{view.saving}</small>
      <button type="button" data-slot="button" data-variant="solid">Start free trial</button>
    </div>
  </div>
</section>
