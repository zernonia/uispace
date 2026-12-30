// Generated from registry/credit-card/credit-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A card preview that tilts toward the pointer with a sheen, shows the brand, and flips to show the security code.
import { createEffect, createSignal, onSettled } from 'solid-js'
import { createCreditCard } from '@uispace/core/credit-card'

export interface CreditCardProps {
  number?: string
  name?: string
  expiry?: string
  cvc?: string
  flipped?: boolean

  /** Added to the root element's classes. */
  class?: string
}

export function CreditCard(props: CreditCardProps) {
  const controller = createCreditCard({
    number: props.number,
    name: props.name,
    expiry: props.expiry,
    cvc: props.cvc,
    flipped: props.flipped,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.number, (value) => controller.setNumber(value))
  createEffect(() => props.name, (value) => controller.setName(value))
  createEffect(() => props.expiry, (value) => controller.setExpiry(value))
  createEffect(() => props.cvc, (value) => controller.setCvc(value))
  createEffect(() => props.flipped, (value) => controller.setFlipped(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'credit-card', controller: controller, agent: {'actions':{'flip':'Turn the card over, to the security code or back.'},'secret':['number','expiry','cvc']} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="credit-card" data-us="" ref={root} data-flipped={state().flipped ? '' : undefined} data-brand={state().brand} class={props.class}>
      <div data-slot="credit-card-inner">
        <div data-slot="credit-card-front" aria-hidden={state().flipped ? 'true' : 'false'}>
          <span data-slot="credit-card-chip" aria-hidden="true"></span>
          <span data-slot="credit-card-brand">{state().brand}</span>
          <span data-slot="credit-card-number">{state().number}</span>
          <div data-slot="credit-card-row">
            <span data-slot="credit-card-name">{state().name}</span>
            <span data-slot="credit-card-expiry">{state().expiry}</span>
          </div>
          <span data-slot="credit-card-glare" aria-hidden="true"></span>
        </div>
        <div data-slot="credit-card-back" aria-hidden={state().flipped ? 'false' : 'true'}>
          <span data-slot="credit-card-stripe" aria-hidden="true"></span>
          <div data-slot="credit-card-signature"><span data-slot="credit-card-cvc">{state().cvc}</span></div>
        </div>
      </div>
      <button type="button" data-slot="credit-card-flip" onClick={() => controller.flip()}>{state().flipped ? 'Show front' : 'Show back'}</button>
    </div>
  )
}
