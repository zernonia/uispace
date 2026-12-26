'use client'
// Generated from registry/project-team/project-team.spec.mjs: edit the spec, then run `pnpm generate`.
// A project and its people: hover the work for a preview and the faces for who they are.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createProjectTeam, type PreviewItem, type TooltipPerson } from '@uispace/core/blocks/project-team'
import { HoverPreview } from './hover-preview'
import { AnimatedTooltip } from './animated-tooltip'

export interface ProjectTeamProps {
  heading?: string
  subheading?: string
  projects: PreviewItem[]
  people: TooltipPerson[]
  note?: string

  /** Added to the root element's classes. */
  className?: string
}

export function ProjectTeam(props: ProjectTeamProps) {
  const [controller] = useState(() => createProjectTeam({ heading: props.heading, subheading: props.subheading, projects: props.projects, people: props.people, note: props.note }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setProjects(props.projects), [controller, props.projects])
  useEffect(() => controller.setPeople(props.people), [controller, props.people])
  useEffect(() => controller.setNote(props.note), [controller, props.note])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'project-team', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="project-team" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="project-team-grid">
        <article data-slot="block-panel" data-panel="work">
          <header data-slot="block-panel-head"><h3>Selected work</h3></header>
          <HoverPreview items={state.projects} />
        </article>
        <div data-slot="project-team-people">
          <small>{state.count}</small>
          <AnimatedTooltip items={state.people} />
          <p>{state.note}</p>
        </div>
      </div>
    </section>
  )
}
