'use client'
// Generated from registry/hover-preview/hover-preview.spec.mjs: edit the spec, then run `pnpm generate`.
// A list whose rows show a preview card that trails the pointer and leans with its speed.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createHoverPreview, type PreviewItem } from '@uispace/core/hover-preview'

export interface HoverPreviewProps {
  items: PreviewItem[]

  /** Added to the root element's classes. */
  className?: string
}

export function HoverPreview(props: HoverPreviewProps) {
  const [controller] = useState(() => createHoverPreview({ items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'hover-preview', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="hover-preview" data-us="" ref={root} className={props.className}>
      <ul data-slot="hover-preview-list">
        {state.items.map((item) => (
          <li key={item.id} data-slot="hover-preview-item" data-id={item.id} data-active={state.active?.id === item.id ? '' : undefined}>
            <span data-slot="hover-preview-title">{item.title}</span>
            {item.meta ? (
              <span data-slot="hover-preview-meta">{item.meta}</span>
            ) : null}
          </li>
        ))}
      </ul>
      <div data-slot="hover-preview-card" aria-hidden="true" data-open={state.open ? '' : undefined} style={{ '--preview-color': state.current.color } as CSSProperties}>
        {state.current.image ? (
          <img data-slot="hover-preview-image" alt="" draggable="false" decoding="async" src={state.current.image} />
        ) : null}
        <span data-slot="hover-preview-label">{state.current.title}</span>
      </div>
    </div>
  )
}
