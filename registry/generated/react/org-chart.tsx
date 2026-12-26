'use client'
// Generated from registry/org-chart/org-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Who reports to whom. Teams fold and unfold from the person who leads them; drag to look around, zoom, and walk it with the arrow keys.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createOrgChart, type OrgPerson } from '@uispace/core/org-chart'

export interface OrgChartProps {
  people: OrgPerson[]
  picked?: string
  label?: string
  onPick?: (event: { person: OrgPerson }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function OrgChart(props: OrgChartProps) {
  const [controller] = useState(() => createOrgChart({ people: props.people, picked: props.picked, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onPick: props.onPick })
  })
  useEffect(() => controller.setPeople(props.people), [controller, props.people])
  useEffect(() => controller.setPicked(props.picked), [controller, props.picked])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'org-chart', controller: controller, agent: {'actions':{'find':'Unfold down to a person and bring them to the middle: pass their id.','fold':'Fold or unfold a person’s team: pass their id.','pick':'Pick a person: pass their id.','zoom':'Closer or further: pass 1 or -1.','fit':'Show the whole chart.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="org-chart" role="group" data-us="" ref={root} aria-label={state.label} className={props.className}>
      <div data-slot="org-chart-view" data-grabbing={state.grabbing ? '' : undefined}>
        <div data-slot="org-chart-sheet" style={{ '--w': state.w, '--h': state.h } as CSSProperties}>
          <svg data-slot="org-chart-lines" aria-hidden="true">
            {state.lines.map((l) => (
              <path key={l.id} d={l.d} data-lit={l.lit ? '' : undefined}></path>
            ))}
          </svg>
          {state.cards.map((c) => (
            <div key={c.id} data-slot="org-chart-card" data-id={c.id} data-picked={c.picked ? '' : undefined} data-chain={c.chain ? '' : undefined} style={{ '--c': c.color, '--x': c.x, '--y': c.y } as CSSProperties}>
              <button type="button" data-slot="org-chart-press" aria-label={c.aria} aria-pressed={c.picked ? 'true' : 'false'} onClick={() => controller.pick(c.id)}>
                {c.image ? (
                  <img alt="" draggable="false" decoding="async" src={c.image} />
                ) : (
                  <i>{c.initials}</i>
                )}
                <span><b>{c.name}</b><small>{c.role}</small></span>
              </button>
              {c.team ? (
                <button type="button" data-slot="org-chart-fold" aria-label={c.foldLabel} aria-expanded={c.open ? 'true' : 'false'} onClick={() => controller.fold(c.id)}>
                  <span>{c.count}</span>
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 6.5 3.500 3.500 3.500-3.500"></path></svg>
                </button>
              ) : null}
            </div>
          ))}
        </div>
      </div>
      <div data-slot="org-chart-tools" role="toolbar" aria-label="Zoom">
        <button type="button" data-slot="org-chart-tool" aria-label="Further away" onClick={() => controller.zoom(-1)}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 8h9"></path></svg>
        </button>
        <span data-slot="org-chart-percent" aria-live="polite">{state.percent}</span>
        <button type="button" data-slot="org-chart-tool" aria-label="Closer" onClick={() => controller.zoom(1)}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 8h9"></path><path d="M8 3.500v9"></path></svg>
        </button>
        <button type="button" data-slot="org-chart-tool" aria-label="Show everyone" onClick={() => controller.fit()}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2.500 6V3.500a1 1 0 0 1 1-1H6"></path>
            <path d="M10 2.500h2.500a1 1 0 0 1 1 1V6"></path>
            <path d="M13.500 10v2.500a1 1 0 0 1-1 1H10"></path>
            <path d="M6 13.500H3.500a1 1 0 0 1-1-1V10"></path>
          </svg>
        </button>
      </div>
    </section>
  )
}
