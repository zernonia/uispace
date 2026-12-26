'use client'
// Generated from registry/usage-meter/usage-meter.spec.mjs: edit the spec, then run `pnpm generate`.
// Plan usage: a meter per limit that fills as it scrolls in, turning amber near the limit and red past it, with what is left and when it resets.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createUsageMeter, type Usage } from '@uispace/core/usage-meter'

export interface UsageMeterProps {
  items: Usage[]
  plan?: string
  resets?: string
  onUpgrade?: (event: Record<string, never>) => void

  /** Added to the root element's classes. */
  className?: string
}

export function UsageMeter(props: UsageMeterProps) {
  const [controller] = useState(() => createUsageMeter({ items: props.items, plan: props.plan, resets: props.resets }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onUpgrade: props.onUpgrade })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setPlan(props.plan), [controller, props.plan])
  useEffect(() => controller.setResets(props.resets), [controller, props.resets])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'usage-meter', controller: controller, agent: {'actions':{'upgrade':'Follow the Upgrade button.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="usage-meter" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <header data-slot="usage-meter-head">
        <div>
          <h3>{state.plan}</h3>
          {state.resets ? (
            <small>{state.resets}</small>
          ) : null}
        </div>
        {state.warn ? (
          <button type="button" data-slot="button" data-variant="solid" data-size="sm" onClick={() => controller.upgrade()}>Upgrade</button>
        ) : null}
      </header>
      <ul>
        {state.items.map((u) => (
          <li key={u.id} data-slot="usage-meter-item" data-level={u.level} style={{ '--pct': u.pct, '--i': u.i } as CSSProperties}>
            <div data-slot="usage-meter-row"><b>{u.label}</b><span>{u.text}</span></div>
            <div data-slot="usage-meter-track" role="meter" aria-valuemin={0} aria-valuemax={u.limit} aria-valuenow={u.used} aria-label={u.label}><span data-slot="usage-meter-fill"></span></div>
            <small>{u.left}</small>
          </li>
        ))}
      </ul>
    </section>
  )
}
