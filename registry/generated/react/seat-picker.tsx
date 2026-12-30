'use client'
// Generated from registry/seat-picker/seat-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// Pick seats in a room drawn from a few lines of text. Prices show as you point, one press finds the best seats left side by side, and the total rolls along.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createSeatPicker, type SeatRow, type SeatKind, type SeatPick } from '@uispace/core/blocks/seat-picker'
import { NumberTicker } from './number-ticker'

export interface SeatPickerProps {
  heading?: string
  subheading?: string
  rows: SeatRow[]
  kinds: SeatKind[]
  taken?: string[]
  picked?: string[]
  max?: number
  curve?: number
  currency?: string
  stage?: string
  bestLabel?: string
  emptyLabel?: string
  takenLabel?: string
  totalLabel?: string
  cta?: string
  onChange?: (event: SeatPick) => void
  onBook?: (event: SeatPick) => void

  /** Added to the root element's classes. */
  className?: string
}

export function SeatPicker(props: SeatPickerProps) {
  const [controller] = useState(() => createSeatPicker({ heading: props.heading, subheading: props.subheading, rows: props.rows, kinds: props.kinds, taken: props.taken, picked: props.picked, max: props.max, curve: props.curve, currency: props.currency, stage: props.stage, bestLabel: props.bestLabel, emptyLabel: props.emptyLabel, takenLabel: props.takenLabel, totalLabel: props.totalLabel, cta: props.cta }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange, onBook: props.onBook })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setRows(props.rows), [controller, props.rows])
  useEffect(() => controller.setKinds(props.kinds), [controller, props.kinds])
  useEffect(() => controller.setTaken(props.taken), [controller, props.taken])
  useEffect(() => controller.setPicked(props.picked), [controller, props.picked])
  useEffect(() => controller.setMax(props.max), [controller, props.max])
  useEffect(() => controller.setCurve(props.curve), [controller, props.curve])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => controller.setStage(props.stage), [controller, props.stage])
  useEffect(() => controller.setBestLabel(props.bestLabel), [controller, props.bestLabel])
  useEffect(() => controller.setEmptyLabel(props.emptyLabel), [controller, props.emptyLabel])
  useEffect(() => controller.setTakenLabel(props.takenLabel), [controller, props.takenLabel])
  useEffect(() => controller.setTotalLabel(props.totalLabel), [controller, props.totalLabel])
  useEffect(() => controller.setCta(props.cta), [controller, props.cta])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'seat-picker', controller: controller, agent: {'actions':{'pick':'Take a seat, or give it back: pass its id, such as \'C7\'.','best':'Pick the best seats left, side by side: pass how many.','book':'Book the seats picked.'},'confirm':{'book':'Book these seats.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="seat-picker" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="seat-picker-card">
        <div data-slot="seat-picker-hall">
          <p data-slot="seat-picker-stage">{state.stage}</p>
          <div data-slot="seat-picker-room" role="group" aria-label="Seats" style={{ '--ratio': state.ratio, '--cell': state.cell } as CSSProperties}>
            {state.seats.map((s) => (
              <button key={s.id} type="button" data-slot="seat-picker-seat" data-id={s.id} aria-label={s.aria} aria-pressed={s.on ? 'true' : 'false'} aria-disabled={s.taken ? 'true' : undefined} tabIndex={s.tab} onClick={() => controller.pick(s.id)} style={{ '--x': s.x, '--y': s.y, '--turn': s.turn, '--c': s.color, '--late': s.late } as CSSProperties}>
                <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m2.800 6.300 2.200 2.200 4.200-4.700"></path></svg>
              </button>
            ))}
            {state.tip ? (
              <div data-slot="seat-picker-tip" aria-hidden="true" style={{ '--x': state.tip?.x, '--y': state.tip?.y, '--c': state.tip?.color } as CSSProperties}>
                <small>{state.tip?.seat}</small>
                <b>{state.tip?.price}</b>
                <small>{state.tip?.kind}</small>
              </div>
            ) : null}
          </div>
          <ul data-slot="seat-picker-key">
            {state.kinds.map((k) => (
              <li key={k.id} style={{ '--c': k.color } as CSSProperties}>
                <i aria-hidden="true"></i>
                <span>{k.label}</span>
                <b>{k.price}</b>
              </li>
            ))}
            <li data-taken=""><i aria-hidden="true"></i><span>{state.takenLabel}</span></li>
          </ul>
        </div>
        <aside data-slot="seat-picker-side">
          <div data-slot="seat-picker-best" role="group" aria-label={state.bestLabel}>
            <span>{state.bestLabel}</span>
            {state.counts.map((c) => (
              <button key={c.n} type="button" data-slot="seat-picker-count" aria-label={state.bestLabel + ' ' + c.n} onClick={() => controller.best(c.n)}>{c.n}</button>
            ))}
          </div>
          {state.none ? (
            <p data-slot="seat-picker-empty">{state.emptyLabel}</p>
          ) : (
            <ul data-slot="seat-picker-list">
              {state.chosen.map((t) => (
                <li key={t.id} style={{ '--c': t.color } as CSSProperties}>
                  <i aria-hidden="true"></i>
                  <span>{t.label}</span>
                  <b>{t.price}</b>
                  <button type="button" aria-label={t.drop} onClick={() => controller.pick(t.id)}>
                    <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 3 6 6"></path><path d="m9 3-6 6"></path></svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
          <p data-slot="seat-picker-total">
            <small>{state.totalLabel}</small>
            <NumberTicker value={state.total} format={state.format} />
          </p>
          <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Book these seats." disabled={state.none} onClick={() => controller.book()}>{state.cta}</button>
          <span data-slot="sr-only" role="status">{state.said}</span>
        </aside>
      </div>
    </section>
  )
}
