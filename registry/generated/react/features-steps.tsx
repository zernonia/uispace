'use client'
// Generated from registry/features-steps/features-steps.spec.mjs: edit the spec, then run `pnpm generate`.
// How it works, in numbered steps joined by a line that draws from one to the next as the section comes into view.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createFeaturesSteps, type Step } from '@uispace/core/blocks/features-steps'

export interface FeaturesStepsProps {
  title: string
  subtitle?: string
  items: Step[]

  /** Added to the root element's classes. */
  className?: string
}

export function FeaturesSteps(props: FeaturesStepsProps) {
  const [controller] = useState(() => createFeaturesSteps({ title: props.title, subtitle: props.subtitle, items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'features-steps', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="features-steps" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className} style={{ '--count': state.count } as CSSProperties}>
      <header data-slot="block-head"><h2>{state.title}</h2><p>{state.subtitle}</p></header>
      <ol data-slot="features-steps-list">
        {state.items.map((s) => (
          <li key={s.id} data-slot="features-steps-item" style={{ '--i': s.index } as CSSProperties}>
            <span data-slot="features-steps-number" aria-hidden="true">{s.number}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
