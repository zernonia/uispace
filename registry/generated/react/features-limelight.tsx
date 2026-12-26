'use client'
// Generated from registry/features-limelight/features-limelight.spec.mjs: edit the spec, then run `pnpm generate`.
// Features under a limelight nav: pick one and its card swaps in, its line revealed word by word.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createFeaturesLimelight, type LimelightFeature } from '@uispace/core/blocks/features-limelight'
import { LimelightNav } from './limelight-nav'
import { TextReveal } from './text-reveal'

export interface FeaturesLimelightProps {
  heading?: string
  subheading?: string
  features: LimelightFeature[]
  value?: string
  onChange?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function FeaturesLimelight(props: FeaturesLimelightProps) {
  const [controller] = useState(() => createFeaturesLimelight({ heading: props.heading, subheading: props.subheading, features: props.features, value: props.value }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setFeatures(props.features), [controller, props.features])
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'features-limelight', controller: controller, agent: {'actions':{'pick':'Show one feature: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="features-limelight" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <LimelightNav items={state.items} value={state.value} onValueChange={($event) => controller.pick($event.value)} />
      <article data-slot="features-limelight-card" aria-live="polite">
        <div>
          <h3>{state.title}</h3>
          <TextReveal by="word" text={state.text} />
          <ul>
            {state.points.map((x) => (
              <li key={x.id}>{x.t}</li>
            ))}
          </ul>
        </div>
        {state.image ? (
          <img alt="" decoding="async" src={state.image} />
        ) : null}
      </article>
    </section>
  )
}
