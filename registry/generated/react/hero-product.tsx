'use client'
// Generated from registry/hero-product/hero-product.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with the product in it: a tight headline with one phrase underlined by hand, then a window of the real app that rises and un-tilts as it scrolls in, its rows arriving one by one.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createHeroProduct, type HeroAction, type AppScreen } from '@uispace/core/blocks/hero-product'

export interface HeroProductProps {
  badge?: string
  title: string
  highlight?: string
  subtitle?: string
  primary?: string
  secondary?: string
  note?: string
  app: AppScreen
  onAction?: (event: HeroAction) => void

  /** Added to the root element's classes. */
  className?: string
}

export function HeroProduct(props: HeroProductProps) {
  const [controller] = useState(() => createHeroProduct({ badge: props.badge, title: props.title, highlight: props.highlight, subtitle: props.subtitle, primary: props.primary, secondary: props.secondary, note: props.note, app: props.app }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAction: props.onAction })
  })
  useEffect(() => controller.setBadge(props.badge), [controller, props.badge])
  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setHighlight(props.highlight), [controller, props.highlight])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setPrimary(props.primary), [controller, props.primary])
  useEffect(() => controller.setSecondary(props.secondary), [controller, props.secondary])
  useEffect(() => controller.setNote(props.note), [controller, props.note])
  useEffect(() => controller.setApp(props.app), [controller, props.app])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'hero-product', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="hero-product" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="hero-product-copy">
        {state.badge ? (
          <span data-slot="hero-product-badge">{state.badge}</span>
        ) : null}
        <h1 data-slot="hero-product-title">
          {state.before}
          {state.mark ? (
            <mark data-slot="hero-product-mark">
              {state.mark}
              <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                <path d="M4 14 C 60 5, 140 4, 296 9 M 30 17 C 110 11, 200 11, 270 14" pathLength="1"></path>
              </svg>
            </mark>
          ) : null}
          {state.after}
        </h1>
        {state.subtitle ? (
          <p data-slot="hero-product-subtitle">{state.subtitle}</p>
        ) : null}
        <div data-slot="hero-product-actions">
          <button type="button" data-slot="button" data-variant="solid" data-size="lg" onClick={() => controller.act('primary')}>{state.primary}</button>
          {state.secondary ? (
            <button type="button" data-slot="button" data-variant="outline" data-size="lg" onClick={() => controller.act('secondary')}>{state.secondary}</button>
          ) : null}
        </div>
        {state.note ? (
          <p data-slot="hero-product-note">{state.note}</p>
        ) : null}
      </div>
      <div data-slot="hero-product-stage">
        <div data-slot="app-window" aria-hidden="true">
          <div data-slot="app-chrome">
            <i></i>
            <i></i>
            <i></i>
            {state.app.url ? (
              <span data-slot="app-url">{state.app.url}</span>
            ) : null}
          </div>
          <div data-slot="app-body">
            <div data-slot="app-side">
              <div data-slot="app-brand"><b>{state.app.mark}</b><span>{state.app.name}</span></div>
              {state.app.nav.map((nv) => (
                <span key={nv.id} data-slot="app-nav" data-active={nv.active ? '' : undefined}>{nv.label}</span>
              ))}
            </div>
            <div data-slot="app-main">
              <div data-slot="app-head">
                <strong>{state.app.heading}</strong>
                {state.app.action ? (
                  <span data-slot="app-action">{state.app.action}</span>
                ) : null}
              </div>
              {state.app.hasStats ? (
                <div data-slot="app-stats">
                  {state.app.stats.map((st) => (
                    <div key={st.id} data-slot="app-stat" style={{ '--i': st.index } as CSSProperties}>
                      <small>{st.label}</small>
                      <b>{st.value}</b>
                      {st.delta ? (
                        <em>{st.delta}</em>
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : null}
              <div data-slot="app-table">
                <div data-slot="app-row" data-head="">
                  {state.app.columns.map((co) => (
                    <span key={co.id}>{co.label}</span>
                  ))}
                </div>
                {state.app.rows.map((rw) => (
                  <div key={rw.id} data-slot="app-row" style={{ '--i': rw.index } as CSSProperties}>
                    <span data-slot="app-lead"><i>{rw.avatar}</i>{rw.lead}</span>
                    {rw.cells.map((ce) => (
                      <span key={ce.id}>{ce.text}</span>
                    ))}
                    {rw.status ? (
                      <span>
                        <em data-slot="app-status" data-tone={rw.tone}>{rw.status}</em>
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
