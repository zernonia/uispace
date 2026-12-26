'use client'
// Generated from registry/hero-projects/hero-projects.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for a portfolio: a list of projects beside one large photo, which wipes to the project under the pointer or the arrow keys.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createHeroProjects, type ProjectItem } from '@uispace/core/blocks/hero-projects'

import { Radio, RadioGroup } from '@ui-sdk/react/radio'

export interface HeroProjectsProps {
  heading: string
  subheading?: string
  primary?: string
  note?: string
  projects: ProjectItem[]
  label?: string
  onAction?: (event: { action: 'primary' }) => void
  onView?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function HeroProjects(props: HeroProjectsProps) {
  const [controller] = useState(() => createHeroProjects({ heading: props.heading, subheading: props.subheading, primary: props.primary, note: props.note, projects: props.projects, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAction: props.onAction, onView: props.onView })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setPrimary(props.primary), [controller, props.primary])
  useEffect(() => controller.setNote(props.note), [controller, props.note])
  useEffect(() => controller.setProjects(props.projects), [controller, props.projects])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'hero-projects', controller: controller, agent: {'actions':{'show':'Show a project’s photo: pass its id.','act':'Follow the button.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="hero-projects" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="hero-projects-side">
        <h1>{state.heading}</h1>
        {state.subheading ? (
          <p data-slot="hero-projects-subheading">{state.subheading}</p>
        ) : null}
        <RadioGroup data-part="hero-projects-list" aria-label={state.label} value={state.active} onValueChange={($value: any) => controller.show($value)}>
          {state.projects.map((p) => (
            <Radio key={p.id} data-project={p.id} value={p.id}>
              <span><b>{p.name}</b><small>{p.text}</small></span>
              {p.year ? (
                <time>{p.year}</time>
              ) : null}
            </Radio>
          ))}
        </RadioGroup>
        <div data-slot="hero-projects-foot">
          <button type="button" data-slot="button" data-variant="solid" data-size="lg" onClick={() => controller.act()}>{state.primary}</button>
          {state.note ? (
            <p>{state.note}</p>
          ) : null}
        </div>
      </div>
      <div data-slot="hero-projects-photos">
        {state.projects.map((p) => (
          <img key={p.id} draggable="false" decoding="async" src={p.image} alt={p.alt} data-on={p.on ? '' : undefined} aria-hidden={p.hidden ? 'true' : undefined} style={{ '--z': p.z } as CSSProperties} />
        ))}
      </div>
    </section>
  )
}
