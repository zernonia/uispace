'use client'
// Generated from registry/credit-card/credit-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A card preview that tilts toward the pointer with a sheen, shows the brand, and flips to show the security code.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createCreditCard } from '@uispace/core/credit-card'

export interface CreditCardProps {
  number?: string
  name?: string
  expiry?: string
  cvc?: string
  flipped?: boolean

  /** Added to the root element's classes. */
  className?: string
}

export function CreditCard(props: CreditCardProps) {
  const [controller] = useState(() => createCreditCard({ number: props.number, name: props.name, expiry: props.expiry, cvc: props.cvc, flipped: props.flipped }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setNumber(props.number), [controller, props.number])
  useEffect(() => controller.setName(props.name), [controller, props.name])
  useEffect(() => controller.setExpiry(props.expiry), [controller, props.expiry])
  useEffect(() => controller.setCvc(props.cvc), [controller, props.cvc])
  useEffect(() => controller.setFlipped(props.flipped), [controller, props.flipped])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'credit-card', controller: controller, agent: {'actions':{'flip':'Turn the card over, to the security code or back.'},'secret':['number','expiry','cvc']} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="credit-card" data-us="" ref={root} data-flipped={state.flipped ? '' : undefined} data-brand={state.brand} className={props.className}>
      <div data-slot="credit-card-inner">
        <div data-slot="credit-card-front" aria-hidden={state.flipped ? 'true' : 'false'}>
          <span data-slot="credit-card-chip" aria-hidden="true"></span>
          <span data-slot="credit-card-brand">{state.brand}</span>
          <span data-slot="credit-card-number">{state.number}</span>
          <div data-slot="credit-card-row">
            <span data-slot="credit-card-name">{state.name}</span>
            <span data-slot="credit-card-expiry">{state.expiry}</span>
          </div>
          <span data-slot="credit-card-glare" aria-hidden="true"></span>
        </div>
        <div data-slot="credit-card-back" aria-hidden={state.flipped ? 'false' : 'true'}>
          <span data-slot="credit-card-stripe" aria-hidden="true"></span>
          <div data-slot="credit-card-signature"><span data-slot="credit-card-cvc">{state.cvc}</span></div>
        </div>
      </div>
      <button type="button" data-slot="credit-card-flip" onClick={() => controller.flip()}>{state.flipped ? 'Show front' : 'Show back'}</button>
    </div>
  )
}
