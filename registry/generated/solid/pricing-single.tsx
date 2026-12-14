// Generated from registry/pricing-single/pricing-single.spec.mjs: edit the spec, then run `pnpm generate`.
// One plan priced per seat: a monthly or yearly switch, a seat stepper and a total that follows, with what is included ticking in.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createPricingSingle } from '@uispace/core/blocks/pricing-single'

export interface PricingSingleProps {
  plan: string
  text?: string
  monthly: number
  yearly: number
  currency?: string
  features: string[]
  minSeats?: number
  onChoose?: (event: { seats: number; yearly: boolean; total: number }) => void
}

export function PricingSingle(props: PricingSingleProps) {
  const controller = createPricingSingle({
    plan: props.plan,
    text: props.text,
    monthly: props.monthly,
    yearly: props.yearly,
    currency: props.currency,
    features: props.features,
    minSeats: props.minSeats,
    onChoose: (event) => props.onChoose?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.plan, (value) => controller.setPlan(value))
  createEffect(() => props.text, (value) => controller.setText(value))
  createEffect(() => props.monthly, (value) => controller.setMonthly(value))
  createEffect(() => props.yearly, (value) => controller.setYearly(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  createEffect(() => props.features, (value) => controller.setFeatures(value))
  createEffect(() => props.minSeats, (value) => controller.setMinSeats(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'pricing-single', controller: controller, agent: {'actions':{'period':'Bill yearly (true) or monthly (false).','seats':'Add or take away seats: pass how many, negative to take away.','choose':'Choose the plan as it is set.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="pricing-single" data-block="" ref={root} data-visible={state().visible ? '' : undefined}>
      <div data-slot="pricing-single-card">
        <div data-slot="pricing-single-main">
          <h2>{state().plan}</h2>
          <p>{state().text}</p>
          <div data-slot="pricing-single-period" role="radiogroup" aria-label="Billing period">
            <button type="button" role="radio" aria-checked={state().yearly ? 'false' : 'true'} onClick={() => controller.period(false)}>Monthly</button>
            <button type="button" role="radio" aria-checked={state().yearly ? 'true' : 'false'} onClick={() => controller.period(true)}>
              Yearly
              <Show when={state().save}>
                <em>{state().save}</em>
              </Show>
            </button>
          </div>
          <ul data-slot="pricing-single-features">
            <For each={state().features} keyed={(f: any) => f.id}>
              {(f$: () => any) => (
                <li style={{ '--i': f$().i }}>{f$().f}</li>
              )}
            </For>
          </ul>
        </div>
        <div data-slot="pricing-single-side">
          <p data-slot="pricing-single-per"><b>{state().per}</b><small>{' per seat / month'}</small></p>
          <div data-slot="pricing-single-seats">
            <span>Seats</span>
            <div>
              <button type="button" aria-label="Fewer seats" disabled={state().fewest} onClick={() => controller.seats(-1)}>−</button>
              <output aria-live="polite">{state().seats}</output>
              <button type="button" aria-label="More seats" onClick={() => controller.seats(1)}>+</button>
            </div>
          </div>
          <p data-slot="pricing-single-total">
            <span>Total</span>
            <b aria-live="polite">{state().total}<small>{' / mo'}</small></b>
          </p>
          <small data-slot="pricing-single-billed">{state().billed}</small>
          <button type="button" data-slot="button" data-variant="solid" onClick={() => controller.choose()}>Start free trial</button>
        </div>
      </div>
    </section>
  )
}
