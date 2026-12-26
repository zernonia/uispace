'use client'
// Generated from registry/integrations-grid/integrations-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A searchable grid of integrations filtered by category; each Connect button turns into a ticked "Connected".
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createIntegrationsGrid, type Integration } from '@uispace/core/blocks/integrations-grid'

export interface IntegrationsGridProps {
  title: string
  subtitle?: string
  items: Integration[]
  onConnect?: (event: { id: string; connected: boolean }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function IntegrationsGrid(props: IntegrationsGridProps) {
  const [controller] = useState(() => createIntegrationsGrid({ title: props.title, subtitle: props.subtitle, items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onConnect: props.onConnect })
  })
  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'integrations-grid', controller: controller, agent: {'actions':{'filter':'Show one category: pass its name as on the chip.','toggle':'Connect or disconnect an integration: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="integrations-grid" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <header data-slot="block-head"><h2>{state.title}</h2><p>{state.subtitle}</p></header>
      <div data-slot="integrations-grid-toolbar">
        <div data-slot="integrations-grid-field">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
          </svg>
          <input type="search" data-slot="integrations-grid-search" aria-label="Search integrations" placeholder="Search integrations" autoComplete="off" />
        </div>
        <div data-slot="integrations-grid-chips" role="group" aria-label="Categories">
          {state.chips.map((c) => (
            <button key={c.id} type="button" data-slot="integrations-grid-chip" aria-pressed={c.on ? 'true' : 'false'} onClick={() => controller.filter(c.id)}>{c.label}</button>
          ))}
        </div>
      </div>
      <ul data-slot="integrations-grid-list">
        {state.cards.map((i) => (
          <li key={i.id} data-slot="integrations-grid-card" style={{ '--i': i.index, '--hue': i.hue } as CSSProperties}>
            <span data-slot="integrations-grid-logo" aria-hidden="true">{i.initial}</span>
            <div data-slot="integrations-grid-copy">
              <h3>{i.name}</h3>
              <p data-slot="integrations-grid-category">{i.category}</p>
              <p>{i.text}</p>
            </div>
            <button type="button" data-slot="integrations-grid-connect" aria-pressed={i.connected ? 'true' : 'false'} onClick={() => controller.toggle(i.id)}>
              <span>{i.connected ? 'Connected' : 'Connect'}</span>
              <span data-slot="sr-only">{' ' + i.name}</span>
            </button>
          </li>
        ))}
      </ul>
      {state.empty ? (
        <p data-slot="integrations-grid-empty">No integrations match “{state.query}”.</p>
      ) : null}
    </section>
  )
}
