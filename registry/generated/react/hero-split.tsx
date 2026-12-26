'use client'
// Generated from registry/hero-split/hero-split.spec.mjs: edit the spec, then run `pnpm generate`.
// A split hero: copy, a checklist and a call to action on one side; a stack of interface cards on the other that leans toward the pointer.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createHeroSplit } from '@uispace/core/blocks/hero-split'

export interface HeroSplitProps {
  title: string
  subtitle?: string
  points?: string[]
  cta?: string
  image?: string
  alt?: string
  onAction?: (event: { action: 'primary' }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function HeroSplit(props: HeroSplitProps) {
  const [controller] = useState(() => createHeroSplit({ title: props.title, subtitle: props.subtitle, points: props.points, cta: props.cta, image: props.image, alt: props.alt }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAction: props.onAction })
  })
  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setPoints(props.points), [controller, props.points])
  useEffect(() => controller.setCta(props.cta), [controller, props.cta])
  useEffect(() => controller.setImage(props.image), [controller, props.image])
  useEffect(() => controller.setAlt(props.alt), [controller, props.alt])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'hero-split', controller: controller, agent: {'actions':{'act':'Follow the call to action.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="hero-split" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="hero-split-layout">
        <div data-slot="hero-split-copy">
          <h1 data-slot="hero-split-title">{state.title}</h1>
          <p data-slot="hero-split-subtitle">{state.subtitle}</p>
          <ul data-slot="hero-split-points">
            {state.points.map((p) => (
              <li key={p.id} style={{ '--i': p.index } as CSSProperties}>{p.text}</li>
            ))}
          </ul>
          <button type="button" data-slot="button" data-variant="solid" data-size="lg" onClick={() => controller.act()}>{state.cta}</button>
        </div>
        {state.image ? (
          <img data-slot="hero-split-image" draggable="false" decoding="async" src={state.image} alt={state.alt} />
        ) : (
          <div data-slot="hero-split-art" aria-hidden="true">
            <div data-slot="hero-split-stack">
              <div data-slot="hero-split-card" data-layer="back"></div>
              <div data-slot="hero-split-card" data-layer="mid"><i></i><i></i><i></i></div>
              <div data-slot="hero-split-card" data-layer="front">
                <b>Revenue</b>
                <strong>$48,210</strong>
                <span data-slot="hero-split-spark"></span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
