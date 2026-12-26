'use client'
// Generated from registry/features-tabs/features-tabs.spec.mjs: edit the spec, then run `pnpm generate`.
// Features as tabs with a preview beside them; it moves on by itself, a bar filling under the current tab, and pauses while you look.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createFeaturesTabs, type FeatureTab } from '@uispace/core/blocks/features-tabs'

export interface FeaturesTabsProps {
  title: string
  subtitle?: string
  items: FeatureTab[]
  interval?: number

  /** Added to the root element's classes. */
  className?: string
}

export function FeaturesTabs(props: FeaturesTabsProps) {
  const [controller] = useState(() => createFeaturesTabs({ title: props.title, subtitle: props.subtitle, items: props.items, interval: props.interval }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setInterval(props.interval), [controller, props.interval])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'features-tabs', controller: controller, agent: {'actions':{'select':'Show one tab: pass its id. This stops the rotation.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="features-tabs" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} data-paused={state.paused ? '' : undefined} data-auto={state.auto ? '' : undefined} className={props.className} style={{ '--duration': state.duration } as CSSProperties}>
      <header data-slot="block-head"><h2>{state.title}</h2><p>{state.subtitle}</p></header>
      <div data-slot="features-tabs-layout">
        <div data-slot="features-tabs-list" role="tablist" aria-label="Features" aria-orientation="vertical">
          {state.items.map((t) => (
            <button key={t.id} type="button" role="tab" data-slot="features-tabs-tab" data-id={t.id} aria-selected={t.active ? 'true' : 'false'} tabIndex={t.active ? 0 : -1} onClick={() => controller.select(t.id)}>
              <span data-slot="features-tabs-icon" aria-hidden="true">{t.icon}</span>
              <span data-slot="features-tabs-copy"><strong>{t.title}</strong><span>{t.text}</span></span>
              <i data-slot="features-tabs-progress" aria-hidden="true"></i>
            </button>
          ))}
        </div>
        <div data-slot="features-tabs-stage">
          {state.items.map((t) => (
            <div key={t.id} role="tabpanel" data-slot="features-tabs-panel" tabIndex={0} data-active={t.active ? '' : undefined} aria-label={t.title}>
              {t.image ? (
                <img data-slot="features-tabs-image" alt="" draggable="false" decoding="async" src={t.image} />
              ) : (
                <div data-slot="features-tabs-art" aria-hidden="true"><span>{t.icon}</span><i></i><i></i><i></i></div>
              )}
              <h3>{t.title}</h3>
              <ul>
                {t.points.map((p) => (
                  <li key={p.id}>{p.text}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
