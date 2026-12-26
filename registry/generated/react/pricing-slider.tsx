'use client'
// Generated from registry/pricing-slider/pricing-slider.spec.mjs: edit the spec, then run `pnpm generate`.
// Usage-based pricing: drag the slider to your volume and the price counts to match.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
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
  className?: string
}

export function PricingSlider(props: PricingSliderProps) {
  const [controller] = useState(() => createPricingSlider({ title: props.title, subtitle: props.subtitle, unit: props.unit, stops: props.stops, index: props.index, currency: props.currency, cta: props.cta, features: props.features }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSelect: props.onSelect })
  })
  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setUnit(props.unit), [controller, props.unit])
  useEffect(() => controller.setStops(props.stops), [controller, props.stops])
  useEffect(() => controller.setIndex(props.index), [controller, props.index])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => controller.setCta(props.cta), [controller, props.cta])
  useEffect(() => controller.setFeatures(props.features), [controller, props.features])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'pricing-slider', controller: controller, agent: {'actions':{'choose':'Choose the plan at the volume on the slider.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="pricing-slider" data-block="" data-us="" ref={root} className={props.className}>
      <header data-slot="block-head"><h2>{state.title}</h2><p>{state.subtitle}</p></header>
      <div data-slot="pricing-slider-card">
        <div data-slot="pricing-slider-top">
          <p data-slot="pricing-slider-amount"><strong>{state.amount}</strong><span>{state.unit}</span></p>
          <p data-slot="pricing-slider-price" aria-live="polite"><strong>{state.price}</strong><span>/ month</span></p>
        </div>
        <input type="range" data-slot="pricing-slider-range" min="0" step="1" max={state.max} aria-label={state.unit} aria-valuetext={state.valueText} style={{ '--fill': state.fill } as CSSProperties} />
        <div data-slot="pricing-slider-ticks" aria-hidden="true">
          {state.ticks.map((t) => (
            <span key={t.id} data-on={t.on ? '' : undefined}>{t.label}</span>
          ))}
        </div>
        <ul data-slot="pricing-slider-features">
          {state.features.map((f) => (
            <li key={f.id}>{f.text}</li>
          ))}
        </ul>
        <button type="button" data-slot="button" data-variant="solid" onClick={() => controller.choose()}>{state.cta}</button>
      </div>
    </section>
  )
}
