'use client'
// Generated from registry/masonry/masonry.spec.mjs: edit the spec, then run `pnpm generate`.
// Photos, notes and cards of any height in even columns, with no gaps. Tiles glide to their new places when you filter, add or resize, and more load as you near the end.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createMasonry, type MasonryItem, type MasonryPack } from '@uispace/core/masonry'

export interface MasonryProps {
  items: MasonryItem[]
  columnWidth?: number
  maxColumns?: number
  gap?: number
  pack?: MasonryPack
  label?: string
  onEndReached?: (event: { count: number }) => void
  renderItem?: (item: MasonryItem) => ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Masonry(props: MasonryProps) {
  const [controller] = useState(() => createMasonry({ items: props.items, columnWidth: props.columnWidth, maxColumns: props.maxColumns, gap: props.gap, pack: props.pack, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onEndReached: props.onEndReached })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setColumnWidth(props.columnWidth), [controller, props.columnWidth])
  useEffect(() => controller.setMaxColumns(props.maxColumns), [controller, props.maxColumns])
  useEffect(() => controller.setGap(props.gap), [controller, props.gap])
  useEffect(() => controller.setPack(props.pack), [controller, props.pack])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'masonry', controller: controller, agent: {'actions':[]} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="masonry" role="list" data-us="" ref={root} aria-label={state.label || undefined} className={props.className} style={{ '--masonry-min': state.min, '--masonry-gap': state.gap } as CSSProperties}>
      {state.items.map((x) => (
        <div key={x.id} data-slot="masonry-item" role="listitem" data-id={x.id}>
          {props.renderItem ? props.renderItem(x) : (
            <article data-slot="masonry-card" data-tinted={x.color ? '' : undefined} style={{ '--tint': x.color ?? '' } as CSSProperties}>
              {x.image ? (
                <img data-slot="masonry-image" draggable="false" decoding="async" src={x.image ?? ''} alt={x.alt ?? ''} width={x.width} height={x.height} />
              ) : null}
              {x.title || x.text || x.meta ? (
                <div data-slot="masonry-words">
                  {x.title ? (
                    <b data-slot="masonry-title">{x.title ?? ''}</b>
                  ) : null}
                  {x.text ? (
                    <p data-slot="masonry-text">{x.text ?? ''}</p>
                  ) : null}
                  {x.meta ? (
                    <small data-slot="masonry-meta">{x.meta ?? ''}</small>
                  ) : null}
                </div>
              ) : null}
              {x.href ? (
                <a data-slot="masonry-link" href={x.href ?? ''} aria-label={x.title ?? x.alt ?? 'Open'}></a>
              ) : null}
            </article>
          )}
        </div>
      ))}
      <span data-slot="masonry-end" aria-hidden="true"></span>
    </div>
  )
}
