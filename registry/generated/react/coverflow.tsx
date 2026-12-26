'use client'
// Generated from registry/coverflow/coverflow.spec.mjs: edit the spec, then run `pnpm generate`.
// Covers in 3D: drag or flick to browse and it lands on the cover the throw carries it to; click one or use the arrow keys.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createCoverflow, type CoverflowItem } from '@uispace/core/coverflow'

export interface CoverflowProps {
  items: CoverflowItem[]
  onChange?: (event: { item: CoverflowItem; index: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function Coverflow(props: CoverflowProps) {
  const [controller] = useState(() => createCoverflow({ items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'coverflow', controller: controller, agent: {'actions':{'go':'Bring a cover to the front by its index.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="coverflow" tabIndex={0} role="group" aria-roledescription="carousel" data-us="" ref={root} className={props.className}>
      <div data-slot="coverflow-stage">
        {state.items.map((item) => (
          <div key={item.id} data-slot="coverflow-item" role="group" aria-roledescription="slide" data-id={item.id} aria-label={item.title} style={{ '--coverflow-color': item.color } as CSSProperties}>
            {item.image ? (
              <img data-slot="coverflow-image" alt="" draggable="false" decoding="async" src={item.image} />
            ) : null}
            <span data-slot="coverflow-title">{item.title}</span>
          </div>
        ))}
      </div>
      <p data-slot="coverflow-caption" aria-live="polite">{state.current.title}</p>
    </div>
  )
}
