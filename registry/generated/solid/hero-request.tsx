// Generated from registry/hero-request/hero-request.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with a request to try: real code beside the promise, a choice of who it goes to, and each step of the delivery landing one by one until the message arrives on a phone.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createHeroRequest, type RequestSample, type RequestCase } from '@uispace/core/blocks/hero-request'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/solid/segmented-control'
import { Radio, RadioGroup } from '@ui-sdk/solid/radio'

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
  class?: string
}

export function HeroRequest(props: HeroRequestProps) {
  const controller = createHeroRequest({
    heading: props.heading,
    subheading: props.subheading,
    primary: props.primary,
    secondary: props.secondary,
    note: props.note,
    samples: props.samples,
    cases: props.cases,
    sender: props.sender,
    message: props.message,
    button: props.button,
    onAction: (event) => props.onAction?.(event),
    onSend: (event) => props.onSend?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.primary, (value) => controller.setPrimary(value))
  createEffect(() => props.secondary, (value) => controller.setSecondary(value))
  createEffect(() => props.note, (value) => controller.setNote(value))
  createEffect(() => props.samples, (value) => controller.setSamples(value))
  createEffect(() => props.cases, (value) => controller.setCases(value))
  createEffect(() => props.sender, (value) => controller.setSender(value))
  createEffect(() => props.message, (value) => controller.setMessage(value))
  createEffect(() => props.button, (value) => controller.setButton(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-request', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.','choose':'Choose who the message goes to and send it: pass the case’s id.','language':'Show the code in another language: pass the sample’s id.','dispatch':'Send the example request again.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="hero-request" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="hero-request-layout">
        <div data-slot="hero-request-copy">
          <h1>{state().heading}</h1>
          <Show when={state().subheading}>
            <p data-slot="hero-request-subheading">{state().subheading}</p>
          </Show>
          <div data-slot="hero-request-actions">
            <button type="button" data-slot="button" data-variant="solid" data-size="lg" onClick={() => controller.act('primary')}>{state().primary}</button>
            <Show when={state().secondary}>
              <button type="button" data-slot="button" data-variant="ghost" data-size="lg" onClick={() => controller.act('secondary')}>{state().secondary}</button>
            </Show>
          </div>
          <Show when={state().note}>
            <p data-slot="hero-request-note">{state().note}</p>
          </Show>
        </div>
        <div data-slot="hero-request-panel">
          <div data-slot="hero-request-bar">
            <SegmentedControl data-part="hero-request-languages" aria-label="Language" value={state().sample} onValueChange={($value: any) => controller.language($value)}>
              <SegmentedControlIndicator></SegmentedControlIndicator>
              <For each={state().samples} keyed={(s: any) => s.id}>
                {(s$: () => any) => (
                  <SegmentedControlItem value={s$().id}>{s$().label}</SegmentedControlItem>
                )}
              </For>
            </SegmentedControl>
          </div>
          <pre data-slot="hero-request-code" tabindex="0" aria-label="The request">
            <code>
              <For each={state().lines} keyed={(l: any) => l.id}>
                {(l$: () => any) => (
                  <span data-slot="hero-request-line">
                    <For each={l$().tokens} keyed={(t: any) => t.id}>
                      {(t$: () => any) => (
                        <span data-kind={t$().kind}>{t$().text}</span>
                      )}
                    </For>
                  </span>
                )}
              </For>
            </code>
          </pre>
          <div data-slot="hero-request-try">
            <RadioGroup data-variant="chips" data-part="hero-request-cases" aria-label="Send it to" value={state().pick} onValueChange={($value: any) => controller.choose($value)}>
              <For each={state().cases} keyed={(c: any) => c.id}>
                {(c$: () => any) => (
                  <Radio value={c$().id}>{c$().label}</Radio>
                )}
              </For>
            </RadioGroup>
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" disabled={state().running} onClick={() => controller.dispatch()}>{state().sendLabel}</button>
          </div>
          <div data-slot="hero-request-result">
            <ol data-slot="hero-request-steps">
              <For each={state().steps} keyed={(x: any) => x.id}>
                {(x$: () => any) => (
                  <li data-state={x$().state} data-shown={x$().shown ? '' : undefined}>
                    <i aria-hidden="true">
                      <Show when={x$().state === 'ok'} fallback={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path></svg>}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
                      </Show>
                    </i>
                    <span><b>{x$().label}</b><small>{x$().text}</small></span>
                    <Show when={x$().time}>
                      <time>{x$().time}</time>
                    </Show>
                  </li>
                )}
              </For>
            </ol>
            <div data-slot="hero-request-phone" aria-hidden="true" data-arrived={state().arrived ? '' : undefined}>
              <div data-slot="hero-request-message">
                <p><b>{state().sender}</b><small>{state().app}</small></p>
                <p>{state().message}</p>
              </div>
            </div>
          </div>
          <p data-slot="hero-request-status" role="status">{state().status}</p>
        </div>
      </div>
    </section>
  )
}
