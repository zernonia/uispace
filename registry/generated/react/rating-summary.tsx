'use client'
// Generated from registry/rating-summary/rating-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// A ratings summary: the average with partly filled stars and a bar per star that grows in; choosing a bar filters the reviews by it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createRatingSummary } from '@uispace/core/rating-summary'

export interface RatingSummaryProps {
  counts: number[]
  label?: string
  onFilter?: (event: { stars: number | null }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function RatingSummary(props: RatingSummaryProps) {
  const [controller] = useState(() => createRatingSummary({ counts: props.counts, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onFilter: props.onFilter })
  })
  useEffect(() => controller.setCounts(props.counts), [controller, props.counts])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'rating-summary', controller: controller, agent: {'actions':{'filter':'Show only reviews with this many stars (1 to 5). The same number again shows every review.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="rating-summary" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="rating-summary-score">
        <b>{state.average}</b>
        <span data-slot="rating-summary-stars" role="img" aria-label={state.aria}>
          {state.stars.map((s) => (
            <i key={s.id} style={{ '--fill': s.fill } as CSSProperties}></i>
          ))}
        </span>
        <small>{state.total}</small>
      </div>
      <ul data-slot="rating-summary-bars">
        {state.rows.map((r) => (
          <li key={r.stars} style={{ '--i': r.i } as CSSProperties}>
            <button type="button" data-slot="rating-summary-row" aria-pressed={r.on ? 'true' : 'false'} onClick={() => controller.filter(r.stars)}>
              <span>{r.label}</span>
              <span data-slot="rating-summary-track" aria-hidden="true">
                <span data-slot="rating-summary-fill" style={{ '--pct': r.pct } as CSSProperties}></span>
              </span>
              <span data-slot="rating-summary-count">{r.share}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
