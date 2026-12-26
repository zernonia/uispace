'use client'
// Generated from registry/sales-leaderboard/sales-leaderboard.spec.mjs: edit the spec, then run `pnpm generate`.
// A sales leaderboard: reps ranked, a bar chart and the total; switch the period to re-rank.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function SalesLeaderboard(props: SalesLeaderboardProps) {
  const [controller] = useState(() => createSalesLeaderboard({ heading: props.heading, subheading: props.subheading, reps: props.reps, periods: props.periods, period: props.period, currency: props.currency }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onPeriodChange: props.onPeriodChange })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setReps(props.reps), [controller, props.reps])
  useEffect(() => controller.setPeriods(props.periods), [controller, props.periods])
  useEffect(() => controller.setPeriod(props.period), [controller, props.period])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'sales-leaderboard', controller: controller, agent: {'actions':{'pick':'Switch the period: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="sales-leaderboard" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="sales-leaderboard-bar">
        <p>
          <small>Closed this period</small>
          <b><NumberTicker value={state.total} format={state.format} /></b>
        </p>
        <PillTabs items={state.tabs} value={state.periodId} onChange={($event) => controller.pick($event.item.id)} />
      </div>
      <div data-slot="sales-leaderboard-grid">
        <ol data-slot="sales-leaderboard-list">
          {state.board.map((r) => (
            <li key={r.id} data-top={r.top ? '' : undefined}>
              <span data-slot="sales-leaderboard-rank">{r.rank}</span>
              <span data-slot="social-post-avatar" aria-hidden="true">
                {r.avatar ? (
                  <img alt="" decoding="async" src={r.avatar} />
                ) : null}
                {r.initials}
              </span>
              <b>{r.name}</b>
              <span>{r.amount}</span>
            </li>
          ))}
        </ol>
        <article data-slot="block-panel" data-panel="bars">
          <header data-slot="block-panel-head"><h3>By rep</h3></header>
          <BarChart data={state.bars} />
        </article>
      </div>
    </section>
  )
}
