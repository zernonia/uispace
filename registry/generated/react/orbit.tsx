'use client'
// Generated from registry/orbit/orbit.spec.mjs: edit the spec, then run `pnpm generate`.
// People, logos or tools circling a centre on their rings. They slow to a stop under the pointer, so any of them can be read and pressed.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createOrbit, type OrbitItem } from '@uispace/core/orbit'

export interface OrbitProps {
  items: OrbitItem[]
  seconds?: number
  rings?: number
  label?: string
  onSelect?: (event: { item: OrbitItem }) => void
  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Orbit(props: OrbitProps) {
  const [controller] = useState(() => createOrbit({ items: props.items, seconds: props.seconds, rings: props.rings, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSelect: props.onSelect })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setSeconds(props.seconds), [controller, props.seconds])
  useEffect(() => controller.setRings(props.rings), [controller, props.rings])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'orbit', controller: controller, agent: {'actions':{'pick':'Choose one: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="orbit" role="group" data-us="" ref={root} aria-label={state.label} data-reading={state.on ? '' : undefined} className={props.className}>
      {state.rings.map((g) => (
        <span key={g.id} data-slot="orbit-ring" aria-hidden="true" style={{ '--r': g.r } as CSSProperties}></span>
      ))}
      <div data-slot="orbit-centre">{props.children}</div>
      {state.items.map((x) => (
        <button key={x.id} type="button" data-slot="orbit-item" data-id={x.id} data-on={x.on ? '' : undefined} aria-label={x.label} onClick={() => controller.pick(x.id)} style={{ '--at': x.at, '--r': x.r, '--dir': x.dir, '--i': x.i, '--tint': x.color } as CSSProperties}>
          <span data-slot="orbit-face">
            {x.image ? (
              <img alt="" draggable="false" decoding="async" src={x.image} />
            ) : (
              <i aria-hidden="true">{x.icon}</i>
            )}
          </span>
          <span data-slot="orbit-card" aria-hidden="true">
            <b>{x.label}</b>
            {x.text ? (
              <small>{x.text}</small>
            ) : null}
          </span>
        </button>
      ))}
    </div>
  )
}
