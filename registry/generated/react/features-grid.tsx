'use client'
// Generated from registry/features-grid/features-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A grid of feature cards with icons; a soft light follows the pointer across them, lighting each border as it passes.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createFeaturesGrid, type Feature } from '@uispace/core/blocks/features-grid'

export interface FeaturesGridProps {
  title: string
  subtitle?: string
  items: Feature[]

  /** Added to the root element's classes. */
  className?: string
}

export function FeaturesGrid(props: FeaturesGridProps) {
  const [controller] = useState(() => createFeaturesGrid({ title: props.title, subtitle: props.subtitle, items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'features-grid', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="features-grid" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <header data-slot="block-head"><h2>{state.title}</h2><p>{state.subtitle}</p></header>
      <ul data-slot="features-grid-list">
        {state.items.map((f) => (
          <li key={f.id} data-slot="features-grid-card" style={{ '--i': f.index } as CSSProperties}>
            <span data-slot="features-grid-icon" aria-hidden="true">{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
