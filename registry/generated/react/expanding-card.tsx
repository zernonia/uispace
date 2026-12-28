'use client'
// Generated from registry/expanding-card/expanding-card.spec.mjs: edit the spec, then run `pnpm generate`.
// Cards that grow into their whole story, picture and title along with them, and shrink back into place when you close them or pull them down.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { createExpandingCard, type ExpandingItem } from '@uispace/core/expanding-card'

export interface ExpandingCardProps {
  items: ExpandingItem[]
  label?: string
  onOpenChange?: (event: { item: ExpandingItem; open: boolean }) => void
  renderDetail?: (item: ExpandingItem) => ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function ExpandingCard(props: ExpandingCardProps) {
  const [controller] = useState(() => createExpandingCard({ items: props.items, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onOpenChange: props.onOpenChange })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'expanding-card', controller: controller, agent: {'actions':{'open':'Open one card: pass its id.','close':'Close the open card.'}} })
    controller.mount(root.current!, () => flushSync(() => {}))
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="expanding-card" role="group" data-us="" ref={root} aria-label={state.label} className={props.className}>
      {state.items.map((x) => (
        <button key={x.id} type="button" data-slot="expanding-card-tile" aria-haspopup="dialog" data-id={x.id} onClick={() => controller.open(x.id)} style={{ '--tint': x.color ?? '' } as CSSProperties}>
          <img alt="" draggable="false" decoding="async" src={x.image} />
          <span data-slot="expanding-card-words">
            {x.eyebrow ? (
              <small>{x.eyebrow ?? ''}</small>
            ) : null}
            <b>{x.title}</b>
            {x.text ? (
              <span>{x.text ?? ''}</span>
            ) : null}
          </span>
        </button>
      ))}
      {state.isOpen && state.current ? (
        <div data-slot="expanding-card-overlay" role="dialog" aria-modal="true" aria-label={state.current?.title ?? ''}>
          <div data-slot="expanding-card-backdrop" aria-hidden="true" onClick={() => controller.close()}></div>
          <article data-slot="expanding-card-open">
            <div data-slot="expanding-card-hero" style={{ '--tint': state.current?.color ?? '' } as CSSProperties}>
              <img draggable="false" src={state.current?.image ?? ''} alt={state.current?.alt ?? ''} />
              <span data-slot="expanding-card-words">
                {state.current!.eyebrow ? (
                  <small>{state.current!.eyebrow ?? ''}</small>
                ) : null}
                <b>{state.current!.title}</b>
                {state.current!.text ? (
                  <span>{state.current!.text ?? ''}</span>
                ) : null}
              </span>
            </div>
            <div data-slot="expanding-card-more">
              {props.renderDetail ? props.renderDetail(state.current!) : (
                <>
                  {(state.current?.body ?? []).map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </>
              )}
            </div>
            <button type="button" data-slot="expanding-card-close" aria-label="Close" onClick={() => controller.close()}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8"></path></svg>
            </button>
          </article>
        </div>
      ) : null}
    </div>
  )
}
