'use client'
// Generated from registry/quote-calculator/quote-calculator.spec.mjs: edit the spec, then run `pnpm generate`.
// A price people work out themselves: sliders, choices and extras, with the total rolling along and a bar that shows what it is made of.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createQuoteCalculator, type QuoteField, type QuoteResult } from '@uispace/core/blocks/quote-calculator'
import { NumberTicker } from './number-ticker'
import { Radio, RadioGroup } from '@ui-sdk/react/radio'

export interface QuoteCalculatorProps {
  heading?: string
  subheading?: string
  fields: QuoteField[]
  base?: number
  baseLabel?: string
  currency?: string
  totalLabel?: string
  note?: string
  cta?: string
  onChange?: (event: QuoteResult) => void
  onSend?: (event: QuoteResult) => void

  /** Added to the root element's classes. */
  className?: string
}

export function QuoteCalculator(props: QuoteCalculatorProps) {
  const [controller] = useState(() => createQuoteCalculator({ heading: props.heading, subheading: props.subheading, fields: props.fields, base: props.base, baseLabel: props.baseLabel, currency: props.currency, totalLabel: props.totalLabel, note: props.note, cta: props.cta }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange, onSend: props.onSend })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setFields(props.fields), [controller, props.fields])
  useEffect(() => controller.setBase(props.base), [controller, props.base])
  useEffect(() => controller.setBaseLabel(props.baseLabel), [controller, props.baseLabel])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => controller.setTotalLabel(props.totalLabel), [controller, props.totalLabel])
  useEffect(() => controller.setNote(props.note), [controller, props.note])
  useEffect(() => controller.setCta(props.cta), [controller, props.cta])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'quote-calculator', controller: controller, agent: {'actions':{'answer':'Answer one question: pass its id and a number, an option’s value, or true or false.','send':'Send the quote.'},'confirm':{'send':'Send this quote request.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="quote-calculator" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="quote-calculator-card">
        <div data-slot="quote-calculator-form">
          {state.fields.map((f) => (
            <div key={f.id} data-slot="quote-calculator-field" style={{ '--c': f.color } as CSSProperties}>
              {f.range ? (
                <div data-slot="quote-calculator-slide">
                  <p><b>{f.label}</b><output>{f.said}</output></p>
                  <input type="range" data-slot="quote-calculator-range" data-id={f.id} min={f.min} max={f.max} step={f.step} value={f.number} aria-label={f.label} aria-valuetext={f.said} style={{ '--fill': f.fill } as CSSProperties} />
                </div>
              ) : null}
              {f.choice ? (
                <div data-slot="quote-calculator-choice">
                  <p><b>{f.label}</b></p>
                  <RadioGroup data-part="quote-calculator-options" data-variant="tiles" aria-label={f.label} value={f.pick} onValueChange={($value: any) => controller.answer(f.id, $value)}>
                    {f.options.map((o) => (
                      <Radio key={o.value} value={o.value}>
                        <b>{o.label}</b>
                        <small>{o.note}</small>
                        <span>{o.price}</span>
                      </Radio>
                    ))}
                  </RadioGroup>
                </div>
              ) : null}
              {f.extra ? (
                <button type="button" data-slot="quote-calculator-extra" role="switch" aria-checked={f.on ? 'true' : 'false'} onClick={() => controller.flip(f.id)}>
                  <span><b>{f.label}</b><small>{f.note}</small></span>
                  <em>{f.price}</em>
                  <i aria-hidden="true"></i>
                </button>
              ) : null}
            </div>
          ))}
        </div>
        <aside data-slot="quote-calculator-sum">
          <small>{state.totalLabel}</small>
          <p data-slot="quote-calculator-total"><NumberTicker value={state.total} format={state.format} /></p>
          <div data-slot="quote-calculator-bar" aria-hidden="true">
            {state.parts.map((p) => (
              <i key={p.id} style={{ '--c': p.color, '--w': p.share } as CSSProperties}></i>
            ))}
          </div>
          <ul data-slot="quote-calculator-lines">
            {state.lines.map((l) => (
              <li key={l.id} style={{ '--c': l.color } as CSSProperties}>
                <i aria-hidden="true"></i>
                <span>{l.label}</span>
                <b>{l.money}</b>
              </li>
            ))}
          </ul>
          <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Send this quote request." onClick={() => controller.send()}>{state.cta}</button>
          {state.note ? (
            <small data-slot="quote-calculator-note">{state.note}</small>
          ) : null}
        </aside>
      </div>
    </section>
  )
}
