'use client'
// Generated from registry/team-members/team-members.spec.mjs: edit the spec, then run `pnpm generate`.
// The team as cards dealt in one after another; each flips over to say what the person does and where they are.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createTeamMembers, type Person } from '@uispace/core/blocks/team-members'

export interface TeamMembersProps {
  heading: string
  subheading?: string
  people: Person[]

  /** Added to the root element's classes. */
  className?: string
}

export function TeamMembers(props: TeamMembersProps) {
  const [controller] = useState(() => createTeamMembers({ heading: props.heading, subheading: props.subheading, people: props.people }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setPeople(props.people), [controller, props.people])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'team-members', controller: controller, agent: {'actions':{'flip':'Turn a person’s card over: pass their id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="team-members" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      <ul data-slot="team-members-grid">
        {state.people.map((x) => (
          <li key={x.id} data-slot="team-members-card" data-flipped={x.flipped ? '' : undefined} style={{ '--i': x.i, '--hue': x.hue } as CSSProperties}>
            <button type="button" aria-pressed={x.flipped ? 'true' : 'false'} onClick={() => controller.flip(x.id)}>
              <span data-slot="team-members-front">
                <span data-slot="team-members-photo" aria-hidden="true">
                  <i></i>
                  <b>{x.initials}</b>
                  {x.avatar ? (
                    <img data-slot="team-members-image" alt="" draggable="false" decoding="async" src={x.avatar} />
                  ) : null}
                </span>
                <b>{x.name}</b>
                <small>{x.role}</small>
              </span>
              <span data-slot="team-members-back">
                <b>{x.name}</b>
                <span>{x.bio}</span>
                {x.location ? (
                  <small>{'📍 '}{x.location}</small>
                ) : null}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
