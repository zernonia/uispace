'use client'
// Generated from registry/features-list/features-list.spec.mjs: edit the spec, then run `pnpm generate`.
// A heading beside a numbered list of features; the row under the pointer or focus opens to its detail while the rest close.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createFeaturesList, type ListFeature } from '@uispace/core/blocks/features-list'

export interface FeaturesListProps {
  heading: string
  subheading?: string
  eyebrow?: string
  items: ListFeature[]
  button?: string
  onAction?: (event: Record<string, never>) => void

  /** Added to the root element's classes. */
  className?: string
}

export function FeaturesList(props: FeaturesListProps) {
  const [controller] = useState(() => createFeaturesList({ heading: props.heading, subheading: props.subheading, eyebrow: props.eyebrow, items: props.items, button: props.button }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAction: props.onAction })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setEyebrow(props.eyebrow), [controller, props.eyebrow])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setButton(props.button), [controller, props.button])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'features-list', controller: controller, agent: {'actions':{'open':'Open one feature’s detail: pass its id.','action':'Follow the section’s button.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="features-list" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="features-list-copy">
        {state.eyebrow ? (
          <p data-slot="block-eyebrow">{state.eyebrow}</p>
        ) : null}
        <h2>{state.heading}</h2>
        <p>{state.subheading}</p>
        {state.button ? (
          <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.action()}>{state.button}</button>
        ) : null}
      </div>
      <ul data-slot="features-list-items">
        {state.items.map((it) => (
          <li key={it.id} data-slot="features-list-item" data-open={it.on ? '' : undefined} onPointerEnter={() => controller.open(it.id)} style={{ '--i': it.i } as CSSProperties}>
            <button type="button" aria-expanded={it.on ? 'true' : 'false'} onFocus={() => controller.open(it.id)} onClick={() => controller.open(it.id)}>
              <span>{it.n}</span>
              <b>{it.title}</b>
              {it.tag ? (
                <em>{it.tag}</em>
              ) : null}
            </button>
            <div data-slot="features-list-detail"><p>{it.text}</p></div>
          </li>
        ))}
      </ul>
    </section>
  )
}
