'use client'
// Generated from registry/pricing-single/pricing-single.spec.mjs: edit the spec, then run `pnpm generate`.
// One plan priced per seat: a monthly or yearly switch, a seat stepper and a total that follows, with what is included ticking in.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createPricingSingle } from '@uispace/core/blocks/pricing-single'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'

export interface PricingSingleProps {
  plan: string
  text?: string
  monthly: number
  yearly: number
  currency?: string
  features: string[]
  minSeats?: number
  unit?: string
  cta?: string
  onChoose?: (event: { seats: number; yearly: boolean; total: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function PricingSingle(props: PricingSingleProps) {
  const [controller] = useState(() => createPricingSingle({ plan: props.plan, text: props.text, monthly: props.monthly, yearly: props.yearly, currency: props.currency, features: props.features, minSeats: props.minSeats, unit: props.unit, cta: props.cta }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChoose: props.onChoose })
  })
  useEffect(() => controller.setPlan(props.plan), [controller, props.plan])
  useEffect(() => controller.setText(props.text), [controller, props.text])
  useEffect(() => controller.setMonthly(props.monthly), [controller, props.monthly])
  useEffect(() => controller.setYearly(props.yearly), [controller, props.yearly])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => controller.setFeatures(props.features), [controller, props.features])
  useEffect(() => controller.setMinSeats(props.minSeats), [controller, props.minSeats])
  useEffect(() => controller.setUnit(props.unit), [controller, props.unit])
  useEffect(() => controller.setCta(props.cta), [controller, props.cta])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'pricing-single', controller: controller, agent: {'actions':{'period':'Bill yearly (true) or monthly (false).','seats':'Add or take away seats: pass how many, negative to take away.','choose':'Choose the plan as it is set.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="pricing-single" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="pricing-single-card">
        <div data-slot="pricing-single-main">
          <h2>{state.plan}</h2>
          <p>{state.text}</p>
          <SegmentedControl data-part="pricing-single-period" aria-label="Billing period" value={state.yearly ? 'yearly' : 'monthly'} onValueChange={($value: any) => controller.period($value === 'yearly')}>
            <SegmentedControlIndicator></SegmentedControlIndicator>
            <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
            <SegmentedControlItem value="yearly">
              Yearly
              {state.save ? (
                <em>{state.save}</em>
              ) : null}
            </SegmentedControlItem>
          </SegmentedControl>
          <ul data-slot="pricing-single-features">
            {state.features.map((f) => (
              <li key={f.id} style={{ '--i': f.i } as CSSProperties}>{f.f}</li>
            ))}
          </ul>
        </div>
        <div data-slot="pricing-single-side">
          <p data-slot="pricing-single-per"><b>{state.per}</b><small>{' '}{state.perUnit}</small></p>
          <div data-slot="pricing-single-seats">
            <span>{state.unitLabel}</span>
            <div>
              <button type="button" aria-label={state.fewer} disabled={state.fewest} onClick={() => controller.seats(-1)}>−</button>
              <output aria-live="polite">{state.seats}</output>
              <button type="button" aria-label={state.more} onClick={() => controller.seats(1)}>+</button>
            </div>
          </div>
          <p data-slot="pricing-single-total">
            <span>Total</span>
            <b aria-live="polite">{state.total}<small>{' / mo'}</small></b>
          </p>
          <small data-slot="pricing-single-billed">{state.billed}</small>
          <button type="button" data-slot="button" data-variant="solid" onClick={() => controller.choose()}>{state.cta}</button>
        </div>
      </div>
    </section>
  )
}
