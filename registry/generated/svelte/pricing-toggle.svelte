<script lang="ts">
  // Generated from registry/pricing-toggle/pricing-toggle.spec.mjs: edit the spec, then run `pnpm generate`.
  // Pricing plans with a monthly / yearly switch: the pill slides, prices count to their new amounts and the featured plan stands forward.
  import { onMount, untrack } from 'svelte'
  import { createPricingToggle, type Plan } from '@uispace/core/blocks/pricing-toggle'

  import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/svelte/segmented-control'

  let { title, subtitle, plans, yearly, currency, onselect, class: className }: {
    title: string
    subtitle?: string
    plans: Plan[]
    yearly?: boolean
    currency?: string
    onselect?: (event: { plan: string; yearly: boolean }) => void
    class?: string
  } = $props()

  const controller = createPricingToggle({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    plans: untrack(() => plans),
    yearly: untrack(() => yearly),
    currency: untrack(() => currency),
    onSelect: (event) => onselect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setPlans(plans))
  $effect(() => controller.setYearly(yearly))
  $effect(() => controller.setCurrency(currency))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'pricing-toggle', controller: controller, agent: {'actions':{'toggle':'Switch between monthly and yearly: pass true for yearly, false for monthly, nothing to switch.','choose':'Choose a plan: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="pricing-toggle" data-block="" data-us="" bind:this={root} class={className}>
  <header data-slot="block-head"><h2>{view.title}</h2><p>{view.subtitle}</p></header>
  {#if view.periods}
    <SegmentedControl data-part="pricing-toggle-switch" aria-label="Billing period" data-yearly={view.yearly ? '' : undefined} value={view.yearly ? 'yearly' : 'monthly'} onValueChange={($value: any) => controller.toggle($value === 'yearly')}>
      <SegmentedControlIndicator></SegmentedControlIndicator>
      <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
      <SegmentedControlItem value="yearly">Yearly<i>−20%</i></SegmentedControlItem>
    </SegmentedControl>
  {/if}
  <div data-slot="pricing-toggle-plans">
    {#each view.cards as c (c.id)}
      <article data-slot="pricing-toggle-plan" data-featured={c.featured ? '' : undefined}>
        {#if c.featured}
          <span data-slot="pricing-toggle-flag">Most popular</span>
        {/if}
        <h3>{c.name}</h3>
        <p data-slot="pricing-toggle-blurb">{c.blurb}</p>
        <p data-slot="pricing-toggle-price"><strong>{c.price}</strong><span>{c.per}</span></p>
        <button type="button" data-slot="button" data-variant={c.featured ? 'solid' : 'outline'} onclick={() => controller.choose(c.id)}>{c.cta}</button>
        <ul>
          {#each c.features as f (f.id)}
            <li>{f.text}</li>
          {/each}
        </ul>
      </article>
    {/each}
  </div>
</section>
