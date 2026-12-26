// Generated from registry/pricing-toggle/pricing-toggle.spec.mjs: edit the spec, then run `pnpm generate`.
// Pricing plans with a monthly / yearly switch: the pill slides, prices count to their new amounts and the featured plan stands forward.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createPricingToggle, type Plan } from '@uispace/core/blocks/pricing-toggle'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/solid/segmented-control'

export interface PricingToggleProps {
  title: string
  subtitle?: string
  plans: Plan[]
  yearly?: boolean
  currency?: string
  onSelect?: (event: { plan: string; yearly: boolean }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function PricingToggle(props: PricingToggleProps) {
  const controller = createPricingToggle({
    title: props.title,
    subtitle: props.subtitle,
    plans: props.plans,
    yearly: props.yearly,
    currency: props.currency,
    onSelect: (event) => props.onSelect?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.plans, (value) => controller.setPlans(value))
  createEffect(() => props.yearly, (value) => controller.setYearly(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'pricing-toggle', controller: controller, agent: {'actions':{'toggle':'Switch between monthly and yearly: pass true for yearly, false for monthly, nothing to switch.','choose':'Choose a plan: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="pricing-toggle" data-block="" data-us="" ref={root} class={props.class}>
      <header data-slot="block-head"><h2>{state().title}</h2><p>{state().subtitle}</p></header>
      <Show when={state().periods}>
        <SegmentedControl data-part="pricing-toggle-switch" aria-label="Billing period" data-yearly={state().yearly ? '' : undefined} value={state().yearly ? 'yearly' : 'monthly'} onValueChange={($value: any) => controller.toggle($value === 'yearly')}>
          <SegmentedControlIndicator></SegmentedControlIndicator>
          <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
          <SegmentedControlItem value="yearly">Yearly<i>−20%</i></SegmentedControlItem>
        </SegmentedControl>
      </Show>
      <div data-slot="pricing-toggle-plans">
        <For each={state().cards} keyed={(c: any) => c.id}>
          {(c$: () => any) => (
            <article data-slot="pricing-toggle-plan" data-featured={c$().featured ? '' : undefined}>
              <Show when={c$().featured}>
                <span data-slot="pricing-toggle-flag">Most popular</span>
              </Show>
              <h3>{c$().name}</h3>
              <p data-slot="pricing-toggle-blurb">{c$().blurb}</p>
              <p data-slot="pricing-toggle-price"><strong>{c$().price}</strong><span>{c$().per}</span></p>
              <button type="button" data-slot="button" data-variant={c$().featured ? 'solid' : 'outline'} onClick={() => controller.choose(c$().id)}>{c$().cta}</button>
              <ul>
                <For each={c$().features} keyed={(f: any) => f.id}>
                  {(f$: () => any) => (
                    <li>{f$().text}</li>
                  )}
                </For>
              </ul>
            </article>
          )}
        </For>
      </div>
    </section>
  )
}
