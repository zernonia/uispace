'use client'
// Generated from registry/hero-centered/hero-centered.spec.mjs: edit the spec, then run `pnpm generate`.
// A centred hero: an announcement pill, a headline whose words rise in one after another, a line of copy and two buttons over a soft grid.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createHeroCentered, type HeroAction } from '@uispace/core/blocks/hero-centered'

export interface HeroCenteredProps {
  badge?: string
  title: string
  subtitle?: string
  primary?: string
  secondary?: string
  onAction?: (event: HeroAction) => void

  /** Added to the root element's classes. */
  className?: string
}

export function HeroCentered(props: HeroCenteredProps) {
  const [controller] = useState(() => createHeroCentered({ badge: props.badge, title: props.title, subtitle: props.subtitle, primary: props.primary, secondary: props.secondary }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAction: props.onAction })
  })
  useEffect(() => controller.setBadge(props.badge), [controller, props.badge])
  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setPrimary(props.primary), [controller, props.primary])
  useEffect(() => controller.setSecondary(props.secondary), [controller, props.secondary])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'hero-centered', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="hero-centered" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="hero-centered-inner">
        {state.badge ? (
          <span data-slot="hero-centered-badge"><i>New</i>{state.badge}</span>
        ) : null}
        <h1 data-slot="hero-centered-title" aria-label={state.title}>
          {state.words.map((w) => (
            <span key={w.id} aria-hidden="true" style={{ '--i': w.index } as CSSProperties}>{w.word}</span>
          ))}
        </h1>
        {state.subtitle ? (
          <p data-slot="hero-centered-subtitle">{state.subtitle}</p>
        ) : null}
        <div data-slot="hero-centered-actions">
          <button type="button" data-slot="button" data-variant="solid" data-size="lg" onClick={() => controller.act('primary')}>{state.primary}</button>
          {state.secondary ? (
            <button type="button" data-slot="button" data-variant="outline" data-size="lg" onClick={() => controller.act('secondary')}>{state.secondary}</button>
          ) : null}
        </div>
      </div>
    </section>
  )
}
