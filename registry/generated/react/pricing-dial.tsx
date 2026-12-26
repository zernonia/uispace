'use client'
// Generated from registry/pricing-dial/pricing-dial.spec.mjs: edit the spec, then run `pnpm generate`.
// Pricing on a dial: turn it to set the seats, flip monthly or yearly, and the price counts to the total.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPricingDial } from '@uispace/core/blocks/pricing-dial'
import { AngleSlider } from './angle-slider'
import { ToggleGroup } from './toggle-group'
import { NumberTicker } from './number-ticker'

export interface PricingDialProps {
  heading?: string
  subheading?: string
  perSeat: number
  maxSeats?: number
  discount?: number
  currency?: string
  onChange?: (event: { seats: number; yearly: boolean; total: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function PricingDial(props: PricingDialProps) {
  const [controller] = useState(() => createPricingDial({ heading: props.heading, subheading: props.subheading, perSeat: props.perSeat, maxSeats: props.maxSeats, discount: props.discount, currency: props.currency }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setPerSeat(props.perSeat), [controller, props.perSeat])
  useEffect(() => controller.setMaxSeats(props.maxSeats), [controller, props.maxSeats])
  useEffect(() => controller.setDiscount(props.discount), [controller, props.discount])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'pricing-dial', controller: controller, agent: {'actions':{'billing':'Switch billing: pass [\'monthly\'] or [\'yearly\'].'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="pricing-dial" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="pricing-dial-card">
        <div data-slot="pricing-dial-knob">
          <AngleSlider value={state.angle} step={6} onValueChange={($event) => controller.dial($event.value)} />
          <b aria-live="polite">{state.seatText}</b>
        </div>
        <div data-slot="pricing-dial-price">
          <ToggleGroup items={state.billing} value={state.billingValue} onValueChange={($event) => controller.billing($event.value)} />
          <p>
            <NumberTicker value={state.total} format={state.format} />
            <small>/month</small>
          </p>
          <small>{state.per}</small>
          <small data-slot="pricing-dial-save">{state.saving}</small>
          <button type="button" data-slot="button" data-variant="solid">Start free trial</button>
        </div>
      </div>
    </section>
  )
}
