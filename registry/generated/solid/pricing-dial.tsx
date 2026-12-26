// Generated from registry/pricing-dial/pricing-dial.spec.mjs: edit the spec, then run `pnpm generate`.
// Pricing on a dial: turn it to set the seats, flip monthly or yearly, and the price counts to the total.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function PricingDial(props: PricingDialProps) {
  const controller = createPricingDial({
    heading: props.heading,
    subheading: props.subheading,
    perSeat: props.perSeat,
    maxSeats: props.maxSeats,
    discount: props.discount,
    currency: props.currency,
    onChange: (event) => props.onChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.perSeat, (value) => controller.setPerSeat(value))
  createEffect(() => props.maxSeats, (value) => controller.setMaxSeats(value))
  createEffect(() => props.discount, (value) => controller.setDiscount(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'pricing-dial', controller: controller, agent: {'actions':{'billing':'Switch billing: pass [\'monthly\'] or [\'yearly\'].'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="pricing-dial" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="pricing-dial-card">
        <div data-slot="pricing-dial-knob">
          <AngleSlider value={state().angle} step={6} onValueChange={($event) => controller.dial($event.value)} />
          <b aria-live="polite">{state().seatText}</b>
        </div>
        <div data-slot="pricing-dial-price">
          <ToggleGroup items={state().billing} value={state().billingValue} onValueChange={($event) => controller.billing($event.value)} />
          <p>
            <NumberTicker value={state().total} format={state().format} />
            <small>/month</small>
          </p>
          <small>{state().per}</small>
          <small data-slot="pricing-dial-save">{state().saving}</small>
          <button type="button" data-slot="button" data-variant="solid">Start free trial</button>
        </div>
      </div>
    </section>
  )
}
