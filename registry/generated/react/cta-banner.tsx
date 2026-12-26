'use client'
// Generated from registry/cta-banner/cta-banner.spec.mjs: edit the spec, then run `pnpm generate`.
// A bold call-to-action panel with a glow that follows the pointer, a line of copy and two buttons.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createCtaBanner } from '@uispace/core/blocks/cta-banner'

export interface CtaBannerProps {
  title: string
  subtitle?: string
  primary?: string
  secondary?: string
  onAction?: (event: { action: 'primary' | 'secondary' }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function CtaBanner(props: CtaBannerProps) {
  const [controller] = useState(() => createCtaBanner({ title: props.title, subtitle: props.subtitle, primary: props.primary, secondary: props.secondary }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAction: props.onAction })
  })
  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setPrimary(props.primary), [controller, props.primary])
  useEffect(() => controller.setSecondary(props.secondary), [controller, props.secondary])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'cta-banner', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="cta-banner" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="cta-banner-panel">
        <h2>{state.title}</h2>
        <p>{state.subtitle}</p>
        <div data-slot="cta-banner-actions">
          <button type="button" data-slot="cta-banner-primary" onClick={() => controller.act('primary')}>{state.primary}</button>
          {state.secondary ? (
            <button type="button" data-slot="cta-banner-secondary" onClick={() => controller.act('secondary')}>{state.secondary}</button>
          ) : null}
        </div>
      </div>
    </section>
  )
}
