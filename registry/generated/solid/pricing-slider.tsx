// Generated from registry/pricing-slider/pricing-slider.spec.mjs: edit the spec, then run `pnpm generate`.
// Usage-based pricing: drag the slider to your volume and the price counts to match.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createPricingSlider, type PriceStop } from '@uispace/core/blocks/pricing-slider'

export interface PricingSliderProps {
  title: string
  subtitle?: string
  unit: string
  stops: PriceStop[]
  index?: number
  currency?: string
  cta?: string
  features?: string[]
  onSelect?: (event: { value: number; price: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function PricingSlider(props: PricingSliderProps) {
  const controller = createPricingSlider({
    title: props.title,
    subtitle: props.subtitle,
    unit: props.unit,
    stops: props.stops,
    index: props.index,
    currency: props.currency,
    cta: props.cta,
    features: props.features,
    onSelect: (event) => props.onSelect?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.unit, (value) => controller.setUnit(value))
  createEffect(() => props.stops, (value) => controller.setStops(value))
  createEffect(() => props.index, (value) => controller.setIndex(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  createEffect(() => props.cta, (value) => controller.setCta(value))
  createEffect(() => props.features, (value) => controller.setFeatures(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'pricing-slider', controller: controller, agent: {'actions':{'choose':'Choose the plan at the volume on the slider.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="pricing-slider" data-block="" data-us="" ref={root} class={props.class}>
      <header data-slot="block-head"><h2>{state().title}</h2><p>{state().subtitle}</p></header>
      <div data-slot="pricing-slider-card">
        <div data-slot="pricing-slider-top">
          <p data-slot="pricing-slider-amount">
            <strong>{state().amount}</strong>
            <span>{state().unit}</span>
          </p>
          <p data-slot="pricing-slider-price" aria-live="polite"><strong>{state().price}</strong><span>/ month</span></p>
        </div>
        <input type="range" data-slot="pricing-slider-range" min="0" step="1" max={state().max} aria-label={state().unit} aria-valuetext={state().valueText} style={{ '--fill': state().fill }} />
        <div data-slot="pricing-slider-ticks" aria-hidden="true">
          <For each={state().ticks} keyed={(t: any) => t.id}>
            {(t$: () => any) => (
              <span data-on={t$().on ? '' : undefined}>{t$().label}</span>
            )}
          </For>
        </div>
        <ul data-slot="pricing-slider-features">
          <For each={state().features} keyed={(f: any) => f.id}>
            {(f$: () => any) => (
              <li>{f$().text}</li>
            )}
          </For>
        </ul>
        <button type="button" data-slot="button" data-variant="solid" onClick={() => controller.choose()}>{state().cta}</button>
      </div>
    </section>
  )
}
