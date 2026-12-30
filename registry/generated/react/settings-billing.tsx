'use client'
// Generated from registry/settings-billing/settings-billing.spec.mjs: edit the spec, then run `pnpm generate`.
// Billing settings: the current plan with a switcher whose highlight slides across the plans, the card on file, and invoices to download.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createSettingsBilling, type BillingPlan, type Invoice } from '@uispace/core/blocks/settings-billing'

import { Radio, RadioGroup } from '@ui-sdk/react/radio'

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
  className?: string
}

export function SettingsBilling(props: SettingsBillingProps) {
  const [controller] = useState(() => createSettingsBilling({ plans: props.plans, plan: props.plan, card: props.card, invoices: props.invoices, renews: props.renews, currency: props.currency }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChangePlan: props.onChangePlan, onDownload: props.onDownload })
  })
  useEffect(() => controller.setPlans(props.plans), [controller, props.plans])
  useEffect(() => controller.setPlan(props.plan), [controller, props.plan])
  useEffect(() => controller.setCard(props.card), [controller, props.card])
  useEffect(() => controller.setInvoices(props.invoices), [controller, props.invoices])
  useEffect(() => controller.setRenews(props.renews), [controller, props.renews])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'settings-billing', controller: controller, agent: {'actions':{'change':'Open the plan switcher.','pick':'Choose a plan in the switcher: pass its id.','confirm':'Change the subscription to the chosen plan.','download':'Download an invoice: pass its id.'},'confirm':{'confirm':'Change the subscription to the chosen plan.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="settings-billing" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="settings-billing-grid">
        <div data-slot="settings-billing-plan" data-changing={state.changing ? '' : undefined}>
          <div data-slot="settings-billing-current">
            <span>
              <small>Current plan</small>
              <b>{state.name}</b>
              <small>
                {state.price}
                {' per month'}
                {state.renews ? (
                  <span>{' · renews '}{state.renews}</span>
                ) : null}
              </small>
            </span>
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" aria-expanded={state.changing ? 'true' : 'false'} onClick={() => controller.change()}>
              {state.changing ? (
                <span>Cancel</span>
              ) : (
                <span>Change plan</span>
              )}
            </button>
          </div>
          {state.changing ? (
            <div data-slot="settings-billing-choose">
              <RadioGroup data-part="settings-billing-plans" data-variant="tiles" aria-label="Plan" style={{ '--at': state.at, '--n': state.count } as CSSProperties} value={state.planPick} onValueChange={($value: any) => controller.pick($value)}>
                <span data-slot="settings-billing-glow" aria-hidden="true"></span>
                {state.plans.map((x) => (
                  <Radio key={x.id} value={x.id}>
                    <b>{x.name}</b>
                    <span>{x.money}<small>/mo</small></span>
                    <small>{x.text}</small>
                    {x.current ? (
                      <em>Current</em>
                    ) : null}
                  </Radio>
                ))}
              </RadioGroup>
              <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Change the subscription to the chosen plan." disabled={state.same} onClick={() => controller.confirm()}>Switch plan</button>
            </div>
          ) : null}
        </div>
        {state.card.map((c) => (
          <div key={c.id} data-slot="settings-billing-card">
            <small>Payment method</small>
            <div data-slot="settings-billing-cc" data-brand={c.brandId}>
              <i aria-hidden="true"></i>
              <b>{c.brand}{' ending '}{c.last4}</b>
              <small>{'Expires '}{c.expires}</small>
            </div>
          </div>
        ))}
        <div data-slot="settings-billing-invoices">
          <h3>Invoices</h3>
          <ul>
            {state.invoices.map((v) => (
              <li key={v.id} style={{ '--i': v.i } as CSSProperties}>
                <span>{v.date}</span>
                <span data-slot="settings-billing-status" data-due={v.due ? '' : undefined}>{v.word}</span>
                <b>{v.money}</b>
                <button type="button" data-slot="settings-billing-download" aria-label={v.label} onClick={() => controller.download(v.id)}></button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
