'use client'
// Generated from registry/pricing-toggle/pricing-toggle.spec.mjs: edit the spec, then run `pnpm generate`.
// Pricing plans with a monthly / yearly switch: the pill slides, prices count to their new amounts and the featured plan stands forward.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPricingToggle, type Plan } from '@uispace/core/blocks/pricing-toggle'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'

export interface PricingToggleProps {
  title: string
  subtitle?: string
  plans: Plan[]
  yearly?: boolean
  currency?: string
  onSelect?: (event: { plan: string; yearly: boolean }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function PricingToggle(props: PricingToggleProps) {
  const [controller] = useState(() => createPricingToggle({ title: props.title, subtitle: props.subtitle, plans: props.plans, yearly: props.yearly, currency: props.currency }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSelect: props.onSelect })
  })
  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setPlans(props.plans), [controller, props.plans])
  useEffect(() => controller.setYearly(props.yearly), [controller, props.yearly])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'pricing-toggle', controller: controller, agent: {'actions':{'toggle':'Switch between monthly and yearly: pass true for yearly, false for monthly, nothing to switch.','choose':'Choose a plan: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="pricing-toggle" data-block="" data-us="" ref={root} className={props.className}>
      <header data-slot="block-head"><h2>{state.title}</h2><p>{state.subtitle}</p></header>
      {state.periods ? (
        <SegmentedControl data-part="pricing-toggle-switch" aria-label="Billing period" data-yearly={state.yearly ? '' : undefined} value={state.yearly ? 'yearly' : 'monthly'} onValueChange={($value: any) => controller.toggle($value === 'yearly')}>
          <SegmentedControlIndicator></SegmentedControlIndicator>
          <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
          <SegmentedControlItem value="yearly">Yearly<i>−20%</i></SegmentedControlItem>
        </SegmentedControl>
      ) : null}
      <div data-slot="pricing-toggle-plans">
        {state.cards.map((c) => (
          <article key={c.id} data-slot="pricing-toggle-plan" data-featured={c.featured ? '' : undefined}>
            {c.featured ? (
              <span data-slot="pricing-toggle-flag">Most popular</span>
            ) : null}
            <h3>{c.name}</h3>
            <p data-slot="pricing-toggle-blurb">{c.blurb}</p>
            <p data-slot="pricing-toggle-price"><strong>{c.price}</strong><span>{c.per}</span></p>
            <button type="button" data-slot="button" data-variant={c.featured ? 'solid' : 'outline'} onClick={() => controller.choose(c.id)}>{c.cta}</button>
            <ul>
              {c.features.map((f) => (
                <li key={f.id}>{f.text}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
