// Generated from registry/team-skills/team-skills.spec.mjs: edit the spec, then run `pnpm generate`.
// Team skills: pick a person and the radar compares them with the team average.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createTeamSkills, type SkillPerson } from '@uispace/core/blocks/team-skills'
import { RadarChart } from './radar-chart'

export interface TeamSkillsProps {
  heading?: string
  subheading?: string
  people: SkillPerson[]
  skills: string[]
  person?: string
  onPick?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function TeamSkills(props: TeamSkillsProps) {
  const controller = createTeamSkills({
    heading: props.heading,
    subheading: props.subheading,
    people: props.people,
    skills: props.skills,
    person: props.person,
    onPick: (event) => props.onPick?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.people, (value) => controller.setPeople(value))
  createEffect(() => props.skills, (value) => controller.setSkills(value))
  createEffect(() => props.person, (value) => controller.setPerson(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'team-skills', controller: controller, agent: {'actions':{'pick':'Compare one person with the team: pass their id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="team-skills" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="team-skills-grid">
        <ul data-slot="team-skills-people">
          <For each={state().list} keyed={(x: any) => x.id}>
            {(x$: () => any) => (
              <li>
                <button type="button" aria-pressed={x$().on ? 'true' : 'false'} onClick={() => controller.pick(x$().id)}>
                  <span data-slot="social-post-avatar" aria-hidden="true">
                    <Show when={x$().avatar}>
                      <img alt="" decoding="async" src={x$().avatar} />
                    </Show>
                    {x$().initials}
                  </span>
                  <span><b>{x$().name}</b><small>{x$().role}</small></span>
                </button>
              </li>
            )}
          </For>
        </ul>
        <article data-slot="block-panel" data-panel="radar">
          <header data-slot="block-panel-head">
            <h3>{state().name}</h3>
            <span data-slot="block-note">{state().role}</span>
          </header>
          <RadarChart series={state().series} data={state().rows} max={100} />
          <p data-slot="block-note" aria-live="polite">{state().best}</p>
        </article>
      </div>
    </section>
  )
}
