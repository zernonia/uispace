'use client'
// Generated from registry/hero-request/hero-request.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with a request to try: real code beside the promise, a choice of who it goes to, and each step of the delivery landing one by one until the message arrives on a phone.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createHeroRequest, type RequestSample, type RequestCase } from '@uispace/core/blocks/hero-request'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Radio, RadioGroup } from '@ui-sdk/react/radio'

export interface HeroRequestProps {
  heading: string
  subheading?: string
  primary?: string
  secondary?: string
  note?: string
  samples: RequestSample[]
  cases: RequestCase[]
  sender?: string
  message?: string
  button?: string
  onAction?: (event: { action: 'primary' | 'secondary' }) => void
  onSend?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function HeroRequest(props: HeroRequestProps) {
  const [controller] = useState(() => createHeroRequest({ heading: props.heading, subheading: props.subheading, primary: props.primary, secondary: props.secondary, note: props.note, samples: props.samples, cases: props.cases, sender: props.sender, message: props.message, button: props.button }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAction: props.onAction, onSend: props.onSend })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setPrimary(props.primary), [controller, props.primary])
  useEffect(() => controller.setSecondary(props.secondary), [controller, props.secondary])
  useEffect(() => controller.setNote(props.note), [controller, props.note])
  useEffect(() => controller.setSamples(props.samples), [controller, props.samples])
  useEffect(() => controller.setCases(props.cases), [controller, props.cases])
  useEffect(() => controller.setSender(props.sender), [controller, props.sender])
  useEffect(() => controller.setMessage(props.message), [controller, props.message])
  useEffect(() => controller.setButton(props.button), [controller, props.button])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'hero-request', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.','choose':'Choose who the message goes to and send it: pass the case’s id.','language':'Show the code in another language: pass the sample’s id.','dispatch':'Send the example request again.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="hero-request" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="hero-request-layout">
        <div data-slot="hero-request-copy">
          <h1>{state.heading}</h1>
          {state.subheading ? (
            <p data-slot="hero-request-subheading">{state.subheading}</p>
          ) : null}
          <div data-slot="hero-request-actions">
            <button type="button" data-slot="button" data-variant="solid" data-size="lg" onClick={() => controller.act('primary')}>{state.primary}</button>
            {state.secondary ? (
              <button type="button" data-slot="button" data-variant="ghost" data-size="lg" onClick={() => controller.act('secondary')}>{state.secondary}</button>
            ) : null}
          </div>
          {state.note ? (
            <p data-slot="hero-request-note">{state.note}</p>
          ) : null}
        </div>
        <div data-slot="hero-request-panel">
          <div data-slot="hero-request-bar">
            <SegmentedControl data-part="hero-request-languages" aria-label="Language" value={state.sample} onValueChange={($value: any) => controller.language($value)}>
              <SegmentedControlIndicator></SegmentedControlIndicator>
              {state.samples.map((s) => (
                <SegmentedControlItem key={s.id} value={s.id}>{s.label}</SegmentedControlItem>
              ))}
            </SegmentedControl>
          </div>
          <pre data-slot="hero-request-code" tabIndex={0} aria-label="The request">
            <code>
              {state.lines.map((l) => (
                <span key={l.id} data-slot="hero-request-line">
                  {l.tokens.map((t) => (
                    <span key={t.id} data-kind={t.kind}>{t.text}</span>
                  ))}
                </span>
              ))}
            </code>
          </pre>
          <div data-slot="hero-request-try">
            <RadioGroup data-variant="chips" data-part="hero-request-cases" aria-label="Send it to" value={state.pick} onValueChange={($value: any) => controller.choose($value)}>
              {state.cases.map((c) => (
                <Radio key={c.id} value={c.id}>{c.label}</Radio>
              ))}
            </RadioGroup>
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" disabled={state.running} onClick={() => controller.dispatch()}>{state.sendLabel}</button>
          </div>
          <div data-slot="hero-request-result">
            <ol data-slot="hero-request-steps">
              {state.steps.map((x) => (
                <li key={x.id} data-state={x.state} data-shown={x.shown ? '' : undefined}>
                  <i aria-hidden="true">
                    {x.state === 'ok' ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path></svg>
                    )}
                  </i>
                  <span><b>{x.label}</b><small>{x.text}</small></span>
                  {x.time ? (
                    <time>{x.time}</time>
                  ) : null}
                </li>
              ))}
            </ol>
            <div data-slot="hero-request-phone" aria-hidden="true" data-arrived={state.arrived ? '' : undefined}>
              <div data-slot="hero-request-message">
                <p><b>{state.sender}</b><small>{state.app}</small></p>
                <p>{state.message}</p>
              </div>
            </div>
          </div>
          <p data-slot="hero-request-status" role="status">{state.status}</p>
        </div>
      </div>
    </section>
  )
}
