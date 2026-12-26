'use client'
// Generated from registry/team-grid/team-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// The people behind the product, as cards that turn over on hover or focus to show a line about each person.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createTeamGrid, type Member } from '@uispace/core/blocks/team-grid'

export interface TeamGridProps {
  title: string
  subtitle?: string
  members: Member[]

  /** Added to the root element's classes. */
  className?: string
}

export function TeamGrid(props: TeamGridProps) {
  const [controller] = useState(() => createTeamGrid({ title: props.title, subtitle: props.subtitle, members: props.members }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setMembers(props.members), [controller, props.members])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'team-grid', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="team-grid" data-block="" data-us="" ref={root} className={props.className}>
      <header data-slot="block-head"><h2>{state.title}</h2><p>{state.subtitle}</p></header>
      <ul data-slot="team-grid-list">
        {state.members.map((m) => (
          <li key={m.id} data-slot="team-grid-card" style={{ '--member-color': m.color } as CSSProperties}>
            <button type="button" data-slot="team-grid-inner">
              <div data-slot="team-grid-front">
                <span data-slot="team-grid-avatar" aria-hidden="true">
                  {m.avatar ? (
                    <img data-slot="team-grid-image" alt="" draggable="false" decoding="async" src={m.avatar} />
                  ) : null}
                  {m.initials}
                </span>
                <b>{m.name}</b>
                <small>{m.role}</small>
              </div>
              <div data-slot="team-grid-back"><p>{m.bio}</p></div>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
