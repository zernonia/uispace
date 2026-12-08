<script lang="ts">
  // Generated from registry/pricing-slider/pricing-slider.spec.mjs: edit the spec, then run `pnpm generate`.
  // Usage-based pricing: drag the slider to your volume and the price counts to match.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createPricingSlider, type PriceStop } from '@uiverse/core/blocks/pricing-slider'

  let { title, subtitle, unit, stops, index, currency, cta, features, onselect }: {
    title: string
    subtitle?: string
    unit: string
    stops: PriceStop[]
    index?: number
    currency?: string
    cta?: string
    features?: string[]
    onselect?: (event: { value: number; price: number }) => void
  } = $props()

  const controller = createPricingSlider({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    unit: untrack(() => unit),
    stops: untrack(() => stops),
    index: untrack(() => index),
    currency: untrack(() => currency),
    cta: untrack(() => cta),
    features: untrack(() => features),
    onSelect: (event) => onselect?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setUnit(unit))
  $effect(() => controller.setStops(stops))
  $effect(() => controller.setIndex(index))
  $effect(() => controller.setCurrency(currency))
  $effect(() => controller.setCta(cta))
  $effect(() => controller.setFeatures(features))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="pricing-slider" data-block bind:this={root}>
  <header data-slot="block-head"><h2>{state.title}</h2><p>{state.subtitle}</p></header>
  <div data-slot="pricing-slider-card">
    <div data-slot="pricing-slider-top">
      <p data-slot="pricing-slider-amount"><strong>{state.amount}</strong><span>{state.unit}</span></p>
      <p data-slot="pricing-slider-price" aria-live="polite"><strong>{state.price}</strong><span>/ month</span></p>
    </div>
    <input type="range" data-slot="pricing-slider-range" min="0" step="1" max={state.max} aria-label={state.unit} aria-valuetext={state.valueText} style:--fill={state.fill} />
    <div data-slot="pricing-slider-ticks" aria-hidden="true">
      {#each state.ticks as t (t.id)}
        <span data-on={t.on ? '' : undefined}>{t.label}</span>
      {/each}
    </div>
    <ul data-slot="pricing-slider-features">
      {#each state.features as f (f.id)}
        <li>{f.text}</li>
      {/each}
    </ul>
    <button type="button" data-slot="button" data-variant="solid" onclick={() => controller.choose()}>{state.cta}</button>
  </div>
</section>
