// Generated from registry/quote-calculator/quote-calculator.spec.mjs: edit the spec, then run `pnpm generate`.
// A price people work out themselves: sliders, choices and extras, with the total rolling along and a bar that shows what it is made of.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createQuoteCalculator, type QuoteField, type QuoteResult } from '@uispace/core/blocks/quote-calculator'
import { NumberTicker } from './number-ticker'
import { Radio, RadioGroup } from '@ui-sdk/solid/radio'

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
  class?: string
}

export function QuoteCalculator(props: QuoteCalculatorProps) {
  const controller = createQuoteCalculator({
    heading: props.heading,
    subheading: props.subheading,
    fields: props.fields,
    base: props.base,
    baseLabel: props.baseLabel,
    currency: props.currency,
    totalLabel: props.totalLabel,
    note: props.note,
    cta: props.cta,
    onChange: (event) => props.onChange?.(event),
    onSend: (event) => props.onSend?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.fields, (value) => controller.setFields(value))
  createEffect(() => props.base, (value) => controller.setBase(value))
  createEffect(() => props.baseLabel, (value) => controller.setBaseLabel(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  createEffect(() => props.totalLabel, (value) => controller.setTotalLabel(value))
  createEffect(() => props.note, (value) => controller.setNote(value))
  createEffect(() => props.cta, (value) => controller.setCta(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'quote-calculator', controller: controller, agent: {'actions':{'answer':'Answer one question: pass its id and a number, an option’s value, or true or false.','send':'Send the quote.'},'confirm':{'send':'Send this quote request.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="quote-calculator" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="quote-calculator-card">
        <div data-slot="quote-calculator-form">
          <For each={state().fields} keyed={(f: any) => f.id}>
            {(f$: () => any) => (
              <div data-slot="quote-calculator-field" style={{ '--c': f$().color }}>
                <Show when={f$().range}>
                  <div data-slot="quote-calculator-slide">
                    <p><b>{f$().label}</b><output>{f$().said}</output></p>
                    <input type="range" data-slot="quote-calculator-range" data-id={f$().id} min={f$().min} max={f$().max} step={f$().step} value={f$().number} aria-label={f$().label} aria-valuetext={f$().said} style={{ '--fill': f$().fill }} />
                  </div>
                </Show>
                <Show when={f$().choice}>
                  <div data-slot="quote-calculator-choice">
                    <p><b>{f$().label}</b></p>
                    <RadioGroup data-part="quote-calculator-options" data-variant="tiles" aria-label={f$().label} value={f$().pick} onValueChange={($value: any) => controller.answer(f$().id, $value)}>
                      <For each={f$().options} keyed={(o: any) => o.value}>
                        {(o$: () => any) => (
                          <Radio value={o$().value}>
                            <b>{o$().label}</b>
                            <small>{o$().note}</small>
                            <span>{o$().price}</span>
                          </Radio>
                        )}
                      </For>
                    </RadioGroup>
                  </div>
                </Show>
                <Show when={f$().extra}>
                  <button type="button" data-slot="quote-calculator-extra" role="switch" aria-checked={f$().on ? 'true' : 'false'} onClick={() => controller.flip(f$().id)}>
                    <span><b>{f$().label}</b><small>{f$().note}</small></span>
                    <em>{f$().price}</em>
                    <i aria-hidden="true"></i>
                  </button>
                </Show>
              </div>
            )}
          </For>
        </div>
        <aside data-slot="quote-calculator-sum">
          <small>{state().totalLabel}</small>
          <p data-slot="quote-calculator-total">
            <NumberTicker value={state().total} format={state().format} />
          </p>
          <div data-slot="quote-calculator-bar" aria-hidden="true">
            <For each={state().parts} keyed={(p: any) => p.id}>
              {(p$: () => any) => (
                <i style={{ '--c': p$().color, '--w': p$().share }}></i>
              )}
            </For>
          </div>
          <ul data-slot="quote-calculator-lines">
            <For each={state().lines} keyed={(l: any) => l.id}>
              {(l$: () => any) => (
                <li style={{ '--c': l$().color }}>
                  <i aria-hidden="true"></i>
                  <span>{l$().label}</span>
                  <b>{l$().money}</b>
                </li>
              )}
            </For>
          </ul>
          <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Send this quote request." onClick={() => controller.send()}>{state().cta}</button>
          <Show when={state().note}>
            <small data-slot="quote-calculator-note">{state().note}</small>
          </Show>
        </aside>
      </div>
    </section>
  )
}
