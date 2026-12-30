// Generated from registry/seat-picker/seat-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// Pick seats in a room drawn from a few lines of text. Prices show as you point, one press finds the best seats left side by side, and the total rolls along.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function SeatPicker(props: SeatPickerProps) {
  const controller = createSeatPicker({
    heading: props.heading,
    subheading: props.subheading,
    rows: props.rows,
    kinds: props.kinds,
    taken: props.taken,
    picked: props.picked,
    max: props.max,
    curve: props.curve,
    currency: props.currency,
    stage: props.stage,
    bestLabel: props.bestLabel,
    emptyLabel: props.emptyLabel,
    takenLabel: props.takenLabel,
    totalLabel: props.totalLabel,
    cta: props.cta,
    onChange: (event) => props.onChange?.(event),
    onBook: (event) => props.onBook?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.rows, (value) => controller.setRows(value))
  createEffect(() => props.kinds, (value) => controller.setKinds(value))
  createEffect(() => props.taken, (value) => controller.setTaken(value))
  createEffect(() => props.picked, (value) => controller.setPicked(value))
  createEffect(() => props.max, (value) => controller.setMax(value))
  createEffect(() => props.curve, (value) => controller.setCurve(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  createEffect(() => props.stage, (value) => controller.setStage(value))
  createEffect(() => props.bestLabel, (value) => controller.setBestLabel(value))
  createEffect(() => props.emptyLabel, (value) => controller.setEmptyLabel(value))
  createEffect(() => props.takenLabel, (value) => controller.setTakenLabel(value))
  createEffect(() => props.totalLabel, (value) => controller.setTotalLabel(value))
  createEffect(() => props.cta, (value) => controller.setCta(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'seat-picker', controller: controller, agent: {'actions':{'pick':'Take a seat, or give it back: pass its id, such as \'C7\'.','best':'Pick the best seats left, side by side: pass how many.','book':'Book the seats picked.'},'confirm':{'book':'Book these seats.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="seat-picker" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="seat-picker-card">
        <div data-slot="seat-picker-hall">
          <p data-slot="seat-picker-stage">{state().stage}</p>
          <div data-slot="seat-picker-room" role="group" aria-label="Seats" style={{ '--ratio': state().ratio, '--cell': state().cell }}>
            <For each={state().seats} keyed={(s: any) => s.id}>
              {(s$: () => any) => (
                <button type="button" data-slot="seat-picker-seat" data-id={s$().id} aria-label={s$().aria} aria-pressed={s$().on ? 'true' : 'false'} aria-disabled={s$().taken ? 'true' : undefined} tabindex={s$().tab} onClick={() => controller.pick(s$().id)} style={{ '--x': s$().x, '--y': s$().y, '--turn': s$().turn, '--c': s$().color, '--late': s$().late }}>
                  <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m2.800 6.300 2.200 2.200 4.200-4.700"></path></svg>
                </button>
              )}
            </For>
            <Show when={state().tip}>
              <div data-slot="seat-picker-tip" aria-hidden="true" style={{ '--x': state().tip?.x, '--y': state().tip?.y, '--c': state().tip?.color }}>
                <small>{state().tip?.seat}</small>
                <b>{state().tip?.price}</b>
                <small>{state().tip?.kind}</small>
              </div>
            </Show>
          </div>
          <ul data-slot="seat-picker-key">
            <For each={state().kinds} keyed={(k: any) => k.id}>
              {(k$: () => any) => (
                <li style={{ '--c': k$().color }}>
                  <i aria-hidden="true"></i>
                  <span>{k$().label}</span>
                  <b>{k$().price}</b>
                </li>
              )}
            </For>
            <li data-taken=""><i aria-hidden="true"></i><span>{state().takenLabel}</span></li>
          </ul>
        </div>
        <aside data-slot="seat-picker-side">
          <div data-slot="seat-picker-best" role="group" aria-label={state().bestLabel}>
            <span>{state().bestLabel}</span>
            <For each={state().counts} keyed={(c: any) => c.n}>
              {(c$: () => any) => (
                <button type="button" data-slot="seat-picker-count" aria-label={state().bestLabel + ' ' + c$().n} onClick={() => controller.best(c$().n)}>{c$().n}</button>
              )}
            </For>
          </div>
          <Show when={state().none} fallback={<ul data-slot="seat-picker-list">
            <For each={state().chosen} keyed={(t: any) => t.id}>
              {(t$: () => any) => (
                <li style={{ '--c': t$().color }}>
                  <i aria-hidden="true"></i>
                  <span>{t$().label}</span>
                  <b>{t$().price}</b>
                  <button type="button" aria-label={t$().drop} onClick={() => controller.pick(t$().id)}>
                    <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 3 6 6"></path><path d="m9 3-6 6"></path></svg>
                  </button>
                </li>
              )}
            </For>
          </ul>}>
            <p data-slot="seat-picker-empty">{state().emptyLabel}</p>
          </Show>
          <p data-slot="seat-picker-total">
            <small>{state().totalLabel}</small>
            <NumberTicker value={state().total} format={state().format} />
          </p>
          <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Book these seats." disabled={state().none} onClick={() => controller.book()}>{state().cta}</button>
          <span data-slot="sr-only" role="status">{state().said}</span>
        </aside>
      </div>
    </section>
  )
}
