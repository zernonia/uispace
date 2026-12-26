// Generated from registry/sales-leaderboard/sales-leaderboard.spec.mjs: edit the spec, then run `pnpm generate`.
// A sales leaderboard: reps ranked, a bar chart and the total; switch the period to re-rank.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createSalesLeaderboard, type Rep } from '@uispace/core/blocks/sales-leaderboard'
import { NumberTicker } from './number-ticker'
import { PillTabs } from './pill-tabs'
import { BarChart } from './bar-chart'

export interface SalesLeaderboardProps {
  heading?: string
  subheading?: string
  reps: Rep[]
  periods: { id: string; label: string }[]
  period?: string
  currency?: string
  onPeriodChange?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function SalesLeaderboard(props: SalesLeaderboardProps) {
  const controller = createSalesLeaderboard({
    heading: props.heading,
    subheading: props.subheading,
    reps: props.reps,
    periods: props.periods,
    period: props.period,
    currency: props.currency,
    onPeriodChange: (event) => props.onPeriodChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.reps, (value) => controller.setReps(value))
  createEffect(() => props.periods, (value) => controller.setPeriods(value))
  createEffect(() => props.period, (value) => controller.setPeriod(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sales-leaderboard', controller: controller, agent: {'actions':{'pick':'Switch the period: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="sales-leaderboard" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="sales-leaderboard-bar">
        <p>
          <small>Closed this period</small>
          <b>
            <NumberTicker value={state().total} format={state().format} />
          </b>
        </p>
        <PillTabs items={state().tabs} value={state().periodId} onChange={($event) => controller.pick($event.item.id)} />
      </div>
      <div data-slot="sales-leaderboard-grid">
        <ol data-slot="sales-leaderboard-list">
          <For each={state().board} keyed={(r: any) => r.id}>
            {(r$: () => any) => (
              <li data-top={r$().top ? '' : undefined}>
                <span data-slot="sales-leaderboard-rank">{r$().rank}</span>
                <span data-slot="social-post-avatar" aria-hidden="true">
                  <Show when={r$().avatar}>
                    <img alt="" decoding="async" src={r$().avatar} />
                  </Show>
                  {r$().initials}
                </span>
                <b>{r$().name}</b>
                <span>{r$().amount}</span>
              </li>
            )}
          </For>
        </ol>
        <article data-slot="block-panel" data-panel="bars">
          <header data-slot="block-panel-head"><h3>By rep</h3></header>
          <BarChart data={state().bars} />
        </article>
      </div>
    </section>
  )
}
