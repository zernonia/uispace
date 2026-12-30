'use client'
// Generated from registry/sign-contract/sign-contract.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign a contract: read the terms, sign the pad (Sign waits for a signature) and it is marked signed.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function SignContract(props: SignContractProps) {
  const [controller] = useState(() => createSignContract({ heading: props.heading, subheading: props.subheading, title: props.title, terms: props.terms, signer: props.signer }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSign: props.onSign })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setTerms(props.terms), [controller, props.terms])
  useEffect(() => controller.setSigner(props.signer), [controller, props.signer])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'sign-contract', controller: controller, agent: {'actions':{'sign':'Sign the contract with the signature on the pad.'},'confirm':{'sign':'Sign the contract with the signature on the pad.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="sign-contract" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <article data-slot="sign-contract-card">
        <header>
          <h3>{state.title}</h3>
          <Status status={state.status} label={state.statusLabel} />
        </header>
        <Steps items={state.steps} current={state.current} />
        <ol data-slot="sign-contract-terms">
          {state.terms.map((t) => (
            <li key={t.id}>{t.t}</li>
          ))}
        </ol>
        <div data-slot="sign-contract-pad" data-signed={state.signed ? '' : undefined}>
          <SignaturePad onChange={($event) => controller.drawn($event.empty, $event.dataUrl)} />
          <small>{'Sign as '}{state.signer}</small>
        </div>
        <div data-slot="block-actions">
          <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Sign the contract with the signature on the pad." disabled={!state.canSign} onClick={() => controller.sign()}>{state.signed ? 'Signed' : 'Sign'}</button>
        </div>
      </article>
    </section>
  )
}
