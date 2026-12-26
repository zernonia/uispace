// Generated from registry/project-team/project-team.spec.mjs: edit the spec, then run `pnpm generate`.
// A project and its people: hover the work for a preview and the faces for who they are.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function ProjectTeam(props: ProjectTeamProps) {
  const controller = createProjectTeam({
    heading: props.heading,
    subheading: props.subheading,
    projects: props.projects,
    people: props.people,
    note: props.note,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.projects, (value) => controller.setProjects(value))
  createEffect(() => props.people, (value) => controller.setPeople(value))
  createEffect(() => props.note, (value) => controller.setNote(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'project-team', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="project-team" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="project-team-grid">
        <article data-slot="block-panel" data-panel="work">
          <header data-slot="block-panel-head"><h3>Selected work</h3></header>
          <HoverPreview items={state().projects} />
        </article>
        <div data-slot="project-team-people">
          <small>{state().count}</small>
          <AnimatedTooltip items={state().people} />
          <p>{state().note}</p>
        </div>
      </div>
    </section>
  )
}
