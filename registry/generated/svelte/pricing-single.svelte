<script lang="ts">
  // Generated from registry/pricing-single/pricing-single.spec.mjs: edit the spec, then run `pnpm generate`.
  // One plan priced per seat: a monthly or yearly switch, a seat stepper and a total that follows, with what is included ticking in.
  import { onMount, untrack } from 'svelte'
  import { createPricingSingle } from '@uispace/core/blocks/pricing-single'

  import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/svelte/segmented-control'

  let { plan, text, monthly, yearly, currency, features, minSeats, unit, cta, onchoose, class: className }: {
    plan: string
    text?: string
    monthly: number
    yearly: number
    currency?: string
    features: string[]
    minSeats?: number
    unit?: string
    cta?: string
    onchoose?: (event: { seats: number; yearly: boolean; total: number }) => void
    class?: string
  } = $props()

  const controller = createPricingSingle({
    plan: untrack(() => plan),
    text: untrack(() => text),
    monthly: untrack(() => monthly),
    yearly: untrack(() => yearly),
    currency: untrack(() => currency),
    features: untrack(() => features),
    minSeats: untrack(() => minSeats),
    unit: untrack(() => unit),
    cta: untrack(() => cta),
    onChoose: (event) => onchoose?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setPlan(plan))
  $effect(() => controller.setText(text))
  $effect(() => controller.setMonthly(monthly))
  $effect(() => controller.setYearly(yearly))
  $effect(() => controller.setCurrency(currency))
  $effect(() => controller.setFeatures(features))
  $effect(() => controller.setMinSeats(minSeats))
  $effect(() => controller.setUnit(unit))
  $effect(() => controller.setCta(cta))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'pricing-single', controller: controller, agent: {'actions':{'period':'Bill yearly (true) or monthly (false).','seats':'Add or take away seats: pass how many, negative to take away.','choose':'Choose the plan as it is set.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="pricing-single" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="pricing-single-card">
    <div data-slot="pricing-single-main">
      <h2>{view.plan}</h2>
      <p>{view.text}</p>
      <SegmentedControl data-part="pricing-single-period" aria-label="Billing period" value={view.yearly ? 'yearly' : 'monthly'} onValueChange={($value: any) => controller.period($value === 'yearly')}>
        <SegmentedControlIndicator></SegmentedControlIndicator>
        <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
        <SegmentedControlItem value="yearly">
          Yearly
          {#if view.save}
            <em>{view.save}</em>
          {/if}
        </SegmentedControlItem>
      </SegmentedControl>
      <ul data-slot="pricing-single-features">
        {#each view.features as f (f.id)}
          <li style:--i={f.i}>{f.f}</li>
        {/each}
      </ul>
    </div>
    <div data-slot="pricing-single-side">
      <p data-slot="pricing-single-per"><b>{view.per}</b><small> {view.perUnit}</small></p>
      <div data-slot="pricing-single-seats">
        <span>{view.unitLabel}</span>
        <div>
          <button type="button" aria-label={view.fewer} disabled={view.fewest} onclick={() => controller.seats(-1)}>−</button>
          <output aria-live="polite">{view.seats}</output>
          <button type="button" aria-label={view.more} onclick={() => controller.seats(1)}>+</button>
        </div>
      </div>
      <p data-slot="pricing-single-total">
        <span>Total</span>
        <b aria-live="polite">{view.total}<small> / mo</small></b>
      </p>
      <small data-slot="pricing-single-billed">{view.billed}</small>
      <button type="button" data-slot="button" data-variant="solid" onclick={() => controller.choose()}>{view.cta}</button>
    </div>
  </div>
</section>
