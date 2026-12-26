'use client'
// Generated from registry/team-skills/team-skills.spec.mjs: edit the spec, then run `pnpm generate`.
// Team skills: pick a person and the radar compares them with the team average.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function TeamSkills(props: TeamSkillsProps) {
  const [controller] = useState(() => createTeamSkills({ heading: props.heading, subheading: props.subheading, people: props.people, skills: props.skills, person: props.person }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onPick: props.onPick })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setPeople(props.people), [controller, props.people])
  useEffect(() => controller.setSkills(props.skills), [controller, props.skills])
  useEffect(() => controller.setPerson(props.person), [controller, props.person])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'team-skills', controller: controller, agent: {'actions':{'pick':'Compare one person with the team: pass their id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="team-skills" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="team-skills-grid">
        <ul data-slot="team-skills-people">
          {state.list.map((x) => (
            <li key={x.id}>
              <button type="button" aria-pressed={x.on ? 'true' : 'false'} onClick={() => controller.pick(x.id)}>
                <span data-slot="social-post-avatar" aria-hidden="true">
                  {x.avatar ? (
                    <img alt="" decoding="async" src={x.avatar} />
                  ) : null}
                  {x.initials}
                </span>
                <span><b>{x.name}</b><small>{x.role}</small></span>
              </button>
            </li>
          ))}
        </ul>
        <article data-slot="block-panel" data-panel="radar">
          <header data-slot="block-panel-head">
            <h3>{state.name}</h3>
            <span data-slot="block-note">{state.role}</span>
          </header>
          <RadarChart series={state.series} data={state.rows} max={100} />
          <p data-slot="block-note" aria-live="polite">{state.best}</p>
        </article>
      </div>
    </section>
  )
}
