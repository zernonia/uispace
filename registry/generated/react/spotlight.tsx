'use client'
// Generated from registry/spotlight/spotlight.spec.mjs: edit the spec, then run `pnpm generate`.
// A grid of cards a soft light follows across, lighting borders and surfaces as it passes.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createSpotlight, type SpotlightItem } from '@uispace/core/spotlight'

export interface SpotlightProps {
  items: SpotlightItem[]

  /** Added to the root element's classes. */
  className?: string
}

export function Spotlight(props: SpotlightProps) {
  const [controller] = useState(() => createSpotlight({ items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'spotlight', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="spotlight" data-us="" ref={root} className={props.className}>
      {state.items.map((item) => (
        <article key={item.id} data-slot="spotlight-card">
          {item.icon ? (
            <span data-slot="spotlight-icon" aria-hidden="true" data-hue={item.hue === undefined ? undefined : ''} style={{ '--hue': item.hue ?? 0 } as CSSProperties}>{item.icon ?? ''}</span>
          ) : null}
          <h3 data-slot="spotlight-title">{item.title}</h3>
          {item.body ? (
            <p data-slot="spotlight-body">{item.body}</p>
          ) : null}
        </article>
      ))}
    </div>
  )
}
