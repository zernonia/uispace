'use client'
// Generated from registry/features-showcase/features-showcase.spec.mjs: edit the spec, then run `pnpm generate`.
// Features beside the product: pick one and the app’s screen for it slides in. It moves on by itself, a bar filling under the current feature, and pauses while you look.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createFeaturesShowcase, type ShowcaseItem } from '@uispace/core/blocks/features-showcase'

export interface FeaturesShowcaseProps {
  eyebrow?: string
  title: string
  subtitle?: string
  items: ShowcaseItem[]
  interval?: number

  /** Added to the root element's classes. */
  className?: string
}

export function FeaturesShowcase(props: FeaturesShowcaseProps) {
  const [controller] = useState(() => createFeaturesShowcase({ eyebrow: props.eyebrow, title: props.title, subtitle: props.subtitle, items: props.items, interval: props.interval }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setEyebrow(props.eyebrow), [controller, props.eyebrow])
  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setInterval(props.interval), [controller, props.interval])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'features-showcase', controller: controller, agent: {'actions':{'select':'Show one feature: pass its id. This stops the rotation.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="features-showcase" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} data-paused={state.paused ? '' : undefined} data-auto={state.auto ? '' : undefined} className={props.className} style={{ '--duration': state.duration } as CSSProperties}>
      <header data-slot="features-showcase-head">
        {state.eyebrow ? (
          <p data-slot="block-eyebrow">{state.eyebrow}</p>
        ) : null}
        <h2>{state.title}</h2>
        {state.subtitle ? (
          <p>{state.subtitle}</p>
        ) : null}
      </header>
      <div data-slot="features-showcase-layout">
        <div data-slot="features-showcase-list" role="tablist" aria-label="Features" aria-orientation="vertical">
          {state.tabs.map((t) => (
            <button key={t.id} type="button" role="tab" data-slot="features-showcase-tab" data-id={t.id} aria-selected={t.active ? 'true' : 'false'} tabIndex={t.active ? 0 : -1} onClick={() => controller.select(t.id)}>
              <strong>{t.title}</strong>
              <span>{t.text}</span>
              <i data-slot="features-showcase-progress" aria-hidden="true"></i>
            </button>
          ))}
        </div>
        <div data-slot="features-showcase-stage" role="tabpanel" aria-label="Preview">
          {state.screens.map((sc) => (
            <div key={sc.id} data-slot="features-showcase-screen" data-side={sc.side}>
              <div data-slot="app-window" aria-hidden="true">
                <div data-slot="app-chrome">
                  <i></i>
                  <i></i>
                  <i></i>
                  {sc.app.url ? (
                    <span data-slot="app-url">{sc.app.url}</span>
                  ) : null}
                </div>
                <div data-slot="app-body">
                  <div data-slot="app-side">
                    <div data-slot="app-brand"><b>{sc.app.mark}</b><span>{sc.app.name}</span></div>
                    {sc.app.nav.map((nv) => (
                      <span key={nv.id} data-slot="app-nav" data-active={nv.active ? '' : undefined}>{nv.label}</span>
                    ))}
                  </div>
                  <div data-slot="app-main">
                    <div data-slot="app-head">
                      <strong>{sc.app.heading}</strong>
                      {sc.app.action ? (
                        <span data-slot="app-action">{sc.app.action}</span>
                      ) : null}
                    </div>
                    {sc.app.hasStats ? (
                      <div data-slot="app-stats">
                        {sc.app.stats.map((st) => (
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
                        {sc.app.columns.map((co) => (
                          <span key={co.id}>{co.label}</span>
                        ))}
                      </div>
                      {sc.app.rows.map((rw) => (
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
          ))}
        </div>
      </div>
    </section>
  )
}
