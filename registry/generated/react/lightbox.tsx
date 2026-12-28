'use client'
// Generated from registry/lightbox/lightbox.spec.mjs: edit the spec, then run `pnpm generate`.
// A grid of photos; one opens by growing out of its tile, and drags away to shrink back into it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { flushSync } from 'react-dom'
import { createLightbox, type LightboxItem } from '@uispace/core/lightbox'

export interface LightboxProps {
  items: LightboxItem[]
  onOpenChange?: (event: { item: LightboxItem; open: boolean }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function Lightbox(props: LightboxProps) {
  const [controller] = useState(() => createLightbox({ items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onOpenChange: props.onOpenChange })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'lightbox', controller: controller, agent: {'actions':{'open':'Open one item large: pass its id.','close':'Close the lightbox.'}} })
    controller.mount(root.current!, () => flushSync(() => {}))
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="lightbox" data-us="" ref={root} className={props.className}>
      <div data-slot="lightbox-grid">
        {state.items.map((item) => (
          <div key={item.id} data-slot="lightbox-cell" data-id={item.id}>
            {!state.isOpen || state.current.id !== item.id ? (
              <button type="button" data-slot="lightbox-tile" aria-label={item.title} onClick={() => controller.open(item.id)} style={{ '--lightbox-color': item.color } as CSSProperties}>
                {item.src ? (
                  <img alt="" draggable="false" src={item.src} />
                ) : null}
              </button>
            ) : null}
          </div>
        ))}
      </div>
      {state.isOpen ? (
        <div data-slot="lightbox-overlay" role="dialog" aria-modal="true" aria-label={state.current.title}>
          <div data-slot="lightbox-backdrop" aria-hidden="true" onClick={() => controller.close()}></div>
          <figure data-slot="lightbox-photo" style={{ '--lightbox-color': state.current.color } as CSSProperties}>
            {state.current.src ? (
              <img draggable="false" src={state.current.src} alt={state.current.title} />
            ) : null}
            <figcaption data-slot="lightbox-caption">{state.current.title}</figcaption>
          </figure>
          <button type="button" data-slot="lightbox-close" aria-label="Close" onClick={() => controller.close()}>×</button>
        </div>
      ) : null}
    </div>
  )
}
