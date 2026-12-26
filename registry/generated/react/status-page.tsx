'use client'
// Generated from registry/status-page/status-page.spec.mjs: edit the spec, then run `pnpm generate`.
// A public status page: the overall state, each component with uptime bars that rise in, and incidents whose earlier updates unfold as a timeline.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createStatusPage, type StatusComponent, type Incident } from '@uispace/core/blocks/status-page'

export interface StatusPageProps {
  brand: string
  components: StatusComponent[]
  incidents?: Incident[]
  onSubscribe?: (event: Record<string, never>) => void

  /** Added to the root element's classes. */
  className?: string
}

export function StatusPage(props: StatusPageProps) {
  const [controller] = useState(() => createStatusPage({ brand: props.brand, components: props.components, incidents: props.incidents }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSubscribe: props.onSubscribe })
  })
  useEffect(() => controller.setBrand(props.brand), [controller, props.brand])
  useEffect(() => controller.setComponents(props.components), [controller, props.components])
  useEffect(() => controller.setIncidents(props.incidents), [controller, props.incidents])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'status-page', controller: controller, agent: {'actions':{'toggle':'Unfold or fold an incident’s earlier updates: pass its id.','follow':'Subscribe to status updates.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="status-page" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <header data-slot="status-page-head">
        <b>{state.brand}{' status'}</b>
        <button type="button" data-slot="button" data-variant="outline" data-size="sm" disabled={state.subscribed} onClick={() => controller.follow()}>
          {state.subscribed ? (
            <span>✓ Subscribed</span>
          ) : (
            <span>Subscribe to updates</span>
          )}
        </button>
      </header>
      <p data-slot="status-page-banner" role="status" data-state={state.state}><i aria-hidden="true"></i>{state.headline}</p>
      <ul data-slot="status-page-components">
        {state.components.map((c) => (
          <li key={c.id} style={{ '--i': c.i } as CSSProperties}>
            <p>
              <b>{c.name}</b>
              <span data-slot="status-page-state" data-state={c.state}>{c.word}</span>
            </p>
            <ol data-slot="status-page-days" aria-hidden="true">
              {c.days.map((d) => (
                <li key={d.id} data-day={d.d} style={{ '--j': d.j } as CSSProperties}></li>
              ))}
            </ol>
            <small><span>90 days ago</span>{c.uptime}<span>Today</span></small>
          </li>
        ))}
      </ul>
      <div data-slot="status-page-incidents">
        <h3>Past incidents</h3>
        {state.quiet ? (
          <p data-slot="status-page-quiet">No incidents in the last 90 days.</p>
        ) : null}
        {state.incidents.map((x) => (
          <article key={x.id} data-slot="status-page-incident" style={{ '--i': x.i } as CSSProperties}>
            <p data-slot="status-page-when">{x.date}</p>
            <h4>{x.title}</h4>
            <p>
              <span data-slot="status-page-step" data-step={x.latestState}>{x.latest}</span>
              {' '}
              {x.summary}
            </p>
            {x.more ? (
              <button type="button" data-slot="status-page-more" aria-expanded={x.open ? 'true' : 'false'} onClick={() => controller.toggle(x.id)}>{x.more}</button>
            ) : null}
            {x.open ? (
              <ol data-slot="status-page-updates">
                {x.earlier.map((u) => (
                  <li key={u.id} style={{ '--j': u.j } as CSSProperties}>
                    <span data-slot="status-page-step" data-step={u.state}>{u.word}</span>
                    <small>{u.time}</small>
                    <p>{u.text}</p>
                  </li>
                ))}
              </ol>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  )
}
