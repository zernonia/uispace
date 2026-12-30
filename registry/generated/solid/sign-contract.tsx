// Generated from registry/sign-contract/sign-contract.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign a contract: read the terms, sign the pad (Sign waits for a signature) and it is marked signed.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createSignContract } from '@uispace/core/blocks/sign-contract'
import { Status } from './status'
import { Steps } from './steps'
import { SignaturePad } from './signature-pad'

export interface SignContractProps {
  heading?: string
  subheading?: string
  title: string
  terms?: string[]
  signer?: string
  onSign?: (event: { name: string; signature: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function SignContract(props: SignContractProps) {
  const controller = createSignContract({
    heading: props.heading,
    subheading: props.subheading,
    title: props.title,
    terms: props.terms,
    signer: props.signer,
    onSign: (event) => props.onSign?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.terms, (value) => controller.setTerms(value))
  createEffect(() => props.signer, (value) => controller.setSigner(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sign-contract', controller: controller, agent: {'actions':{'sign':'Sign the contract with the signature on the pad.'},'confirm':{'sign':'Sign the contract with the signature on the pad.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="sign-contract" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <article data-slot="sign-contract-card">
        <header>
          <h3>{state().title}</h3>
          <Status status={state().status} label={state().statusLabel} />
        </header>
        <Steps items={state().steps} current={state().current} />
        <ol data-slot="sign-contract-terms">
          <For each={state().terms} keyed={(t: any) => t.id}>
            {(t$: () => any) => (
              <li>{t$().t}</li>
            )}
          </For>
        </ol>
        <div data-slot="sign-contract-pad" data-signed={state().signed ? '' : undefined}>
          <SignaturePad onChange={($event) => controller.drawn($event.empty, $event.dataUrl)} />
          <small>{'Sign as '}{state().signer}</small>
        </div>
        <div data-slot="block-actions">
          <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Sign the contract with the signature on the pad." disabled={!state().canSign} onClick={() => controller.sign()}>{state().signed ? 'Signed' : 'Sign'}</button>
        </div>
      </article>
    </section>
  )
}
