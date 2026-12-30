'use client'
// Generated from registry/hero-booking/hero-booking.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero that books: a full-width photo with the promise on it and, across its foot, what, when and a button that says exactly what you are booking and for how much.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createHeroBooking, type BookingChoice, type BookingDay } from '@uispace/core/blocks/hero-booking'

import { Radio, RadioGroup } from '@ui-sdk/react/radio'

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
  className?: string
}

export function HeroBooking(props: HeroBookingProps) {
  const [controller] = useState(() => createHeroBooking({ heading: props.heading, subheading: props.subheading, image: props.image, alt: props.alt, ink: props.ink, note: props.note, choices: props.choices, choicesLabel: props.choicesLabel, days: props.days, daysLabel: props.daysLabel, cta: props.cta, currency: props.currency, done: props.done }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onBook: props.onBook })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setImage(props.image), [controller, props.image])
  useEffect(() => controller.setAlt(props.alt), [controller, props.alt])
  useEffect(() => controller.setInk(props.ink), [controller, props.ink])
  useEffect(() => controller.setNote(props.note), [controller, props.note])
  useEffect(() => controller.setChoices(props.choices), [controller, props.choices])
  useEffect(() => controller.setChoicesLabel(props.choicesLabel), [controller, props.choicesLabel])
  useEffect(() => controller.setDays(props.days), [controller, props.days])
  useEffect(() => controller.setDaysLabel(props.daysLabel), [controller, props.daysLabel])
  useEffect(() => controller.setCta(props.cta), [controller, props.cta])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => controller.setDone(props.done), [controller, props.done])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'hero-booking', controller: controller, agent: {'actions':{'choose':'Choose what to book: pass the choice’s id.','pick':'Choose the day: pass its id.','book':'Book what is chosen.'},'confirm':{'book':'Book this?'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="hero-booking" data-block="" data-us="" ref={root} data-ink={state.ink} data-visible={state.visible ? '' : undefined} className={props.className}>
      <img data-slot="hero-booking-image" draggable="false" decoding="async" src={state.image} alt={state.alt} />
      <div data-slot="hero-booking-layout">
        <div data-slot="hero-booking-copy">
          <h1>{state.heading}</h1>
          {state.subheading ? (
            <p>{state.subheading}</p>
          ) : null}
          {state.note ? (
            <p data-slot="hero-booking-note">{state.note}</p>
          ) : null}
        </div>
        <div data-slot="hero-booking-bar">
          <div data-slot="hero-booking-field">
            <b>{state.choicesLabel}</b>
            <RadioGroup data-variant="tiles" data-part="hero-booking-choices" aria-label={state.choicesLabel} value={state.choice} onValueChange={($value: any) => controller.choose($value)}>
              {state.choices.map((c) => (
                <Radio key={c.id} value={c.id}>
                  <span>
                    <strong>{c.label}</strong>
                    {c.text ? (
                      <small>{c.text}</small>
                    ) : null}
                  </span>
                </Radio>
              ))}
            </RadioGroup>
          </div>
          <div data-slot="hero-booking-field">
            <b>{state.daysLabel}</b>
            <RadioGroup data-variant="tiles" data-part="hero-booking-days" aria-label={state.daysLabel} value={state.day} onValueChange={($value: any) => controller.pick($value)}>
              {state.days.map((d) => (
                <Radio key={d.id} value={d.id} disabled={d.full}>
                  <span>
                    <strong>{d.label}</strong>
                    {d.detail ? (
                      <small>{d.detail}</small>
                    ) : null}
                    {d.left ? (
                      <small data-low={d.low ? '' : undefined}>{d.left}</small>
                    ) : null}
                  </span>
                </Radio>
              ))}
            </RadioGroup>
          </div>
          <div data-slot="hero-booking-go">
            <button type="button" data-slot="button" data-variant="solid" data-size="lg" data-agent-confirm="Book this?" disabled={state.none} onClick={() => controller.book()}>
              <span>{state.action}</span>
              {state.price ? (
                <span data-slot="hero-booking-price">{state.price}</span>
              ) : null}
            </button>
            <p role="status">{state.thanks}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
