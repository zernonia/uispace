// Generated from registry/settings-billing/settings-billing.spec.mjs: edit the spec, then run `pnpm generate`.
// Billing settings: the current plan with a switcher whose highlight slides across the plans, the card on file, and invoices to download.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createSettingsBilling, type BillingPlan, type Invoice } from '@uispace/core/blocks/settings-billing'

import { Radio, RadioGroup } from '@ui-sdk/solid/radio'

export interface SettingsBillingProps {
  plans: BillingPlan[]
  plan: string
  card?: { brand: string; last4: string; expires: string }
  invoices: Invoice[]
  renews?: string
  currency?: string
  onChangePlan?: (event: { id: string }) => void
  onDownload?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function SettingsBilling(props: SettingsBillingProps) {
  const controller = createSettingsBilling({
    plans: props.plans,
    plan: props.plan,
    card: props.card,
    invoices: props.invoices,
    renews: props.renews,
    currency: props.currency,
    onChangePlan: (event) => props.onChangePlan?.(event),
    onDownload: (event) => props.onDownload?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.plans, (value) => controller.setPlans(value))
  createEffect(() => props.plan, (value) => controller.setPlan(value))
  createEffect(() => props.card, (value) => controller.setCard(value))
  createEffect(() => props.invoices, (value) => controller.setInvoices(value))
  createEffect(() => props.renews, (value) => controller.setRenews(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-billing', controller: controller, agent: {'actions':{'change':'Open the plan switcher.','pick':'Choose a plan in the switcher: pass its id.','confirm':'Change the subscription to the chosen plan.','download':'Download an invoice: pass its id.'},'confirm':{'confirm':'Change the subscription to the chosen plan.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="settings-billing" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="settings-billing-grid">
        <div data-slot="settings-billing-plan" data-changing={state().changing ? '' : undefined}>
          <div data-slot="settings-billing-current">
            <span>
              <small>Current plan</small>
              <b>{state().name}</b>
              <small>
                {state().price}
                {' per month'}
                <Show when={state().renews}>
                  <span>{' · renews '}{state().renews}</span>
                </Show>
              </small>
            </span>
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" aria-expanded={state().changing ? 'true' : 'false'} onClick={() => controller.change()}>
              <Show when={state().changing} fallback={<span>Change plan</span>}>
                <span>Cancel</span>
              </Show>
            </button>
          </div>
          <Show when={state().changing}>
            <div data-slot="settings-billing-choose">
              <RadioGroup data-part="settings-billing-plans" data-variant="tiles" aria-label="Plan" style={{ '--at': state().at, '--n': state().count }} value={state().planPick} onValueChange={($value: any) => controller.pick($value)}>
                <span data-slot="settings-billing-glow" aria-hidden="true"></span>
                <For each={state().plans} keyed={(x: any) => x.id}>
                  {(x$: () => any) => (
                    <Radio value={x$().id}>
                      <b>{x$().name}</b>
                      <span>{x$().money}<small>/mo</small></span>
                      <small>{x$().text}</small>
                      <Show when={x$().current}>
                        <em>Current</em>
                      </Show>
                    </Radio>
                  )}
                </For>
              </RadioGroup>
              <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Change the subscription to the chosen plan." disabled={state().same} onClick={() => controller.confirm()}>Switch plan</button>
            </div>
          </Show>
        </div>
        <For each={state().card} keyed={(c: any) => c.id}>
          {(c$: () => any) => (
            <div data-slot="settings-billing-card">
              <small>Payment method</small>
              <div data-slot="settings-billing-cc" data-brand={c$().brandId}>
                <i aria-hidden="true"></i>
                <b>{c$().brand}{' ending '}{c$().last4}</b>
                <small>{'Expires '}{c$().expires}</small>
              </div>
            </div>
          )}
        </For>
        <div data-slot="settings-billing-invoices">
          <h3>Invoices</h3>
          <ul>
            <For each={state().invoices} keyed={(v: any) => v.id}>
              {(v$: () => any) => (
                <li style={{ '--i': v$().i }}>
                  <span>{v$().date}</span>
                  <span data-slot="settings-billing-status" data-due={v$().due ? '' : undefined}>{v$().word}</span>
                  <b>{v$().money}</b>
                  <button type="button" data-slot="settings-billing-download" aria-label={v$().label} onClick={() => controller.download(v$().id)}></button>
                </li>
              )}
            </For>
          </ul>
        </div>
      </div>
    </section>
  )
}
