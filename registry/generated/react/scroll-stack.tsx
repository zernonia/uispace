'use client'
// Generated from registry/scroll-stack/scroll-stack.spec.mjs: edit the spec, then run `pnpm generate`.
// Cards that pin and pile up as you scroll, each sinking back as the next lands on it. For features, chapters or case studies.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createScrollStack, type ScrollStackItem } from '@uispace/core/scroll-stack'

export interface ScrollStackProps {
  items: ScrollStackItem[]
  depth?: number
  label?: string

  /** Added to the root element's classes. */
  className?: string
}

export function ScrollStack(props: ScrollStackProps) {
  const [controller] = useState(() => createScrollStack({ items: props.items, depth: props.depth, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setDepth(props.depth), [controller, props.depth])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'scroll-stack', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="scroll-stack" role="list" data-us="" ref={root} aria-label={state.label} className={props.className}>
      {state.items.map((x) => (
        <div key={x.id} data-slot="scroll-stack-item" role="listitem" style={{ '--i': x.i } as CSSProperties}>
          <article data-slot="scroll-stack-card" style={{ '--tint': x.color } as CSSProperties}>
            <div data-slot="scroll-stack-words">
              {x.eyebrow ? (
                <small>{x.eyebrow}</small>
              ) : null}
              <h3>{x.title}</h3>
              {x.text ? (
                <p>{x.text}</p>
              ) : null}
            </div>
            {x.image ? (
              <img alt="" draggable="false" decoding="async" src={x.image} />
            ) : null}
          </article>
        </div>
      ))}
    </div>
  )
}
