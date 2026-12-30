// Generated from registry/hero-booking/hero-booking.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero that books: a full-width photo with the promise on it and, across its foot, what, when and a button that says exactly what you are booking and for how much.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createHeroBooking, type BookingChoice, type BookingDay } from '@uispace/core/blocks/hero-booking'

import { Radio, RadioGroup } from '@ui-sdk/solid/radio'

export interface HeroBookingProps {
  heading: string
  subheading?: string
  image: string
  alt?: string
  ink?: 'light' | 'dark'
  note?: string
  choices: BookingChoice[]
  choicesLabel?: string
  days: BookingDay[]
  daysLabel?: string
  cta?: string
  currency?: string
  done?: string
  onBook?: (event: { choice: string; day: string; price: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function HeroBooking(props: HeroBookingProps) {
  const controller = createHeroBooking({
    heading: props.heading,
    subheading: props.subheading,
    image: props.image,
    alt: props.alt,
    ink: props.ink,
    note: props.note,
    choices: props.choices,
    choicesLabel: props.choicesLabel,
    days: props.days,
    daysLabel: props.daysLabel,
    cta: props.cta,
    currency: props.currency,
    done: props.done,
    onBook: (event) => props.onBook?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.image, (value) => controller.setImage(value))
  createEffect(() => props.alt, (value) => controller.setAlt(value))
  createEffect(() => props.ink, (value) => controller.setInk(value))
  createEffect(() => props.note, (value) => controller.setNote(value))
  createEffect(() => props.choices, (value) => controller.setChoices(value))
  createEffect(() => props.choicesLabel, (value) => controller.setChoicesLabel(value))
  createEffect(() => props.days, (value) => controller.setDays(value))
  createEffect(() => props.daysLabel, (value) => controller.setDaysLabel(value))
  createEffect(() => props.cta, (value) => controller.setCta(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  createEffect(() => props.done, (value) => controller.setDone(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-booking', controller: controller, agent: {'actions':{'choose':'Choose what to book: pass the choice’s id.','pick':'Choose the day: pass its id.','book':'Book what is chosen.'},'confirm':{'book':'Book this?'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="hero-booking" data-block="" data-us="" ref={root} data-ink={state().ink} data-visible={state().visible ? '' : undefined} class={props.class}>
      <img data-slot="hero-booking-image" draggable="false" decoding="async" src={state().image} alt={state().alt} />
      <div data-slot="hero-booking-layout">
        <div data-slot="hero-booking-copy">
          <h1>{state().heading}</h1>
          <Show when={state().subheading}>
            <p>{state().subheading}</p>
          </Show>
          <Show when={state().note}>
            <p data-slot="hero-booking-note">{state().note}</p>
          </Show>
        </div>
        <div data-slot="hero-booking-bar">
          <div data-slot="hero-booking-field">
            <b>{state().choicesLabel}</b>
            <RadioGroup data-variant="tiles" data-part="hero-booking-choices" aria-label={state().choicesLabel} value={state().choice} onValueChange={($value: any) => controller.choose($value)}>
              <For each={state().choices} keyed={(c: any) => c.id}>
                {(c$: () => any) => (
                  <Radio value={c$().id}>
                    <span>
                      <strong>{c$().label}</strong>
                      <Show when={c$().text}>
                        <small>{c$().text}</small>
                      </Show>
                    </span>
                  </Radio>
                )}
              </For>
            </RadioGroup>
          </div>
          <div data-slot="hero-booking-field">
            <b>{state().daysLabel}</b>
            <RadioGroup data-variant="tiles" data-part="hero-booking-days" aria-label={state().daysLabel} value={state().day} onValueChange={($value: any) => controller.pick($value)}>
              <For each={state().days} keyed={(d: any) => d.id}>
                {(d$: () => any) => (
                  <Radio value={d$().id} disabled={d$().full}>
                    <span>
                      <strong>{d$().label}</strong>
                      <Show when={d$().detail}>
                        <small>{d$().detail}</small>
                      </Show>
                      <Show when={d$().left}>
                        <small data-low={d$().low ? '' : undefined}>{d$().left}</small>
                      </Show>
                    </span>
                  </Radio>
                )}
              </For>
            </RadioGroup>
          </div>
          <div data-slot="hero-booking-go">
            <button type="button" data-slot="button" data-variant="solid" data-size="lg" data-agent-confirm="Book this?" disabled={state().none} onClick={() => controller.book()}>
              <span>{state().action}</span>
              <Show when={state().price}>
                <span data-slot="hero-booking-price">{state().price}</span>
              </Show>
            </button>
            <p role="status">{state().thanks}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
