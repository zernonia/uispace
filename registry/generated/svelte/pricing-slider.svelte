<script lang="ts">
  // Generated from registry/pricing-slider/pricing-slider.spec.mjs: edit the spec, then run `pnpm generate`.
  // Usage-based pricing: drag the slider to your volume and the price counts to match.
  import { onMount, untrack } from 'svelte'
  import { createPricingSlider, type PriceStop } from '@uispace/core/blocks/pricing-slider'

  let { title, subtitle, unit, stops, index, currency, cta, features, onselect, class: className }: {
    title: string
    subtitle?: string
    unit: string
    stops: PriceStop[]
    index?: number
    currency?: string
    cta?: string
    features?: string[]
    onselect?: (event: { value: number; price: number }) => void
    class?: string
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
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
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
    Reflect.set(root, Symbol.for('uispace'), { name: 'pricing-slider', controller: controller, agent: {'actions':{'choose':'Choose the plan at the volume on the slider.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="pricing-slider" data-block="" data-us="" bind:this={root} class={className}>
  <header data-slot="block-head"><h2>{view.title}</h2><p>{view.subtitle}</p></header>
  <div data-slot="pricing-slider-card">
    <div data-slot="pricing-slider-top">
      <p data-slot="pricing-slider-amount"><strong>{view.amount}</strong><span>{view.unit}</span></p>
      <p data-slot="pricing-slider-price" aria-live="polite"><strong>{view.price}</strong><span>/ month</span></p>
    </div>
    <input type="range" data-slot="pricing-slider-range" min="0" step="1" max={view.max} aria-label={view.unit} aria-valuetext={view.valueText} style:--fill={view.fill} />
    <div data-slot="pricing-slider-ticks" aria-hidden="true">
      {#each view.ticks as t (t.id)}
        <span data-on={t.on ? '' : undefined}>{t.label}</span>
      {/each}
    </div>
    <ul data-slot="pricing-slider-features">
      {#each view.features as f (f.id)}
        <li>{f.text}</li>
      {/each}
    </ul>
    <button type="button" data-slot="button" data-variant="solid" onclick={() => controller.choose()}>{view.cta}</button>
  </div>
</section>
