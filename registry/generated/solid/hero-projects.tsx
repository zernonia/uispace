// Generated from registry/hero-projects/hero-projects.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for a portfolio: a list of projects beside one large photo, which wipes to the project under the pointer or the arrow keys.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createHeroProjects, type ProjectItem } from '@uispace/core/blocks/hero-projects'

import { Radio, RadioGroup } from '@ui-sdk/solid/radio'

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
  class?: string
}

export function HeroProjects(props: HeroProjectsProps) {
  const controller = createHeroProjects({
    heading: props.heading,
    subheading: props.subheading,
    primary: props.primary,
    note: props.note,
    projects: props.projects,
    label: props.label,
    onAction: (event) => props.onAction?.(event),
    onView: (event) => props.onView?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.primary, (value) => controller.setPrimary(value))
  createEffect(() => props.note, (value) => controller.setNote(value))
  createEffect(() => props.projects, (value) => controller.setProjects(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-projects', controller: controller, agent: {'actions':{'show':'Show a project’s photo: pass its id.','act':'Follow the button.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="hero-projects" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="hero-projects-side">
        <h1>{state().heading}</h1>
        <Show when={state().subheading}>
          <p data-slot="hero-projects-subheading">{state().subheading}</p>
        </Show>
        <RadioGroup data-part="hero-projects-list" aria-label={state().label} value={state().active} onValueChange={($value: any) => controller.show($value)}>
          <For each={state().projects} keyed={(p: any) => p.id}>
            {(p$: () => any) => (
              <Radio data-project={p$().id} value={p$().id}>
                <span><b>{p$().name}</b><small>{p$().text}</small></span>
                <Show when={p$().year}>
                  <time>{p$().year}</time>
                </Show>
              </Radio>
            )}
          </For>
        </RadioGroup>
        <div data-slot="hero-projects-foot">
          <button type="button" data-slot="button" data-variant="solid" data-size="lg" onClick={() => controller.act()}>{state().primary}</button>
          <Show when={state().note}>
            <p>{state().note}</p>
          </Show>
        </div>
      </div>
      <div data-slot="hero-projects-photos">
        <For each={state().projects} keyed={(p: any) => p.id}>
          {(p$: () => any) => (
            <img draggable="false" decoding="async" src={p$().image} alt={p$().alt} data-on={p$().on ? '' : undefined} aria-hidden={p$().hidden ? 'true' : undefined} style={{ '--z': p$().z }} />
          )}
        </For>
      </div>
    </section>
  )
}
