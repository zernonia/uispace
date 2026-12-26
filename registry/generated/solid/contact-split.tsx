// Generated from registry/contact-split/contact-split.spec.mjs: edit the spec, then run `pnpm generate`.
// Contact in two halves: ways to reach the team over a map with a bouncing pin, and a form with topic chips that turns into a thank-you once sent.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createContactSplit, type ContactWay } from '@uispace/core/blocks/contact-split'

import { Radio, RadioGroup } from '@ui-sdk/solid/radio'

export interface ContactSplitProps {
  heading: string
  subheading?: string
  ways: ContactWay[]
  topics?: string[]
  city?: string
  onSend?: (event: { topic: string; name: string; email: string; message: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ContactSplit(props: ContactSplitProps) {
  const controller = createContactSplit({
    heading: props.heading,
    subheading: props.subheading,
    ways: props.ways,
    topics: props.topics,
    city: props.city,
    onSend: (event) => props.onSend?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.ways, (value) => controller.setWays(value))
  createEffect(() => props.topics, (value) => controller.setTopics(value))
  createEffect(() => props.city, (value) => controller.setCity(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'contact-split', controller: controller, agent: {'actions':{'topic':'Choose a topic chip: pass its text.','again':'Clear the form to send another message.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="contact-split" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="contact-split-card">
        <div data-slot="contact-split-info">
          <h2>{state().heading}</h2>
          <p>{state().subheading}</p>
          <dl>
            <For each={state().ways} keyed={(w: any) => w.id}>
              {(w$: () => any) => (
                <div data-way={w$().id} style={{ '--i': w$().i }}><dt>{w$().label}</dt><dd>{w$().value}</dd></div>
              )}
            </For>
          </dl>
          <div data-slot="contact-split-map" aria-hidden="true">
            <i></i>
            <Show when={state().city}>
              <span>{state().city}</span>
            </Show>
          </div>
        </div>
        <div data-slot="contact-split-side">
          <Show when={!state().done} fallback={<div data-slot="contact-split-done" role="status">
            <span data-slot="contact-split-plane" aria-hidden="true"></span>
            <h3>{'Thanks, '}{state().name}!</h3>
            <p>We usually reply within a working day.</p>
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" onClick={() => controller.again()}>Send another</button>
          </div>}>
            <form data-slot="contact-split-form" novalidate="">
              <RadioGroup data-part="contact-split-topics" data-variant="chips" aria-label="Topic" value={state().topicPick} onValueChange={($value: any) => controller.topic($value)}>
                <For each={state().topics} keyed={(t: any) => t.id}>
                  {(t$: () => any) => (
                    <Radio value={t$().id}>{t$().t}</Radio>
                  )}
                </For>
              </RadioGroup>
              <label><span>Name</span><input name="name" autocomplete="name" /></label>
              <label>
                <span>Email</span>
                <input name="email" type="email" autocomplete="email" />
              </label>
              <label><span>Message</span><textarea name="message"></textarea></label>
              <p data-slot="contact-split-error" aria-live="polite">{state().error}</p>
              <button type="submit" data-slot="button" data-variant="solid" disabled={state().busy}>
                <Show when={state().busy} fallback={<span>Send message</span>}>
                  <span>Sending…</span>
                </Show>
              </button>
            </form>
          </Show>
        </div>
      </div>
    </section>
  )
}
