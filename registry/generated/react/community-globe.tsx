'use client'
// Generated from registry/community-globe/community-globe.spec.mjs: edit the spec, then run `pnpm generate`.
// Where the members of a community are, on a turning globe, beside a list with each one’s local time; “Awake now” keeps only those in daytime, and choosing a member turns the globe to them.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createCommunityGlobe, type GeoInput, type CommunityMember } from '@uispace/maps/blocks/community-globe'
import { GlobeMap } from './globe-map'

export interface CommunityGlobeProps {
  heading?: string
  subheading?: string
  geo: GeoInput
  members: CommunityMember[]
  awakeOnly?: boolean
  onSelect?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function CommunityGlobe(props: CommunityGlobeProps) {
  const [controller] = useState(() => createCommunityGlobe({ heading: props.heading, subheading: props.subheading, geo: props.geo, members: props.members, awakeOnly: props.awakeOnly }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSelect: props.onSelect })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setGeo(props.geo), [controller, props.geo])
  useEffect(() => controller.setMembers(props.members), [controller, props.members])
  useEffect(() => controller.setAwakeOnly(props.awakeOnly), [controller, props.awakeOnly])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'community-globe', controller: controller, agent: {'actions':{'select':'Turn the globe to a member: pass their id.','toggleAwake':'Keep only members in daytime, or show everyone again.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="community-globe" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="community-globe-grid">
        <div data-slot="community-globe-stage">
          <GlobeMap geo={state.geo} markers={state.markers} selected={state.selected} still={state.still} list={false} onSelect={($event) => controller.select($event.id)} />
        </div>
        <article data-slot="block-panel" data-panel="members">
          <header data-slot="block-panel-head">
            <h3>Members</h3>
            <button type="button" data-slot="community-globe-awake" aria-pressed={state.awakeOnly ? 'true' : 'false'} onClick={() => controller.toggleAwake()}>Awake now</button>
          </header>
          <ul data-slot="community-globe-list">
            {state.members.map((m) => (
              <li key={m.id}>
                <button type="button" aria-pressed={m.on ? 'true' : 'false'} onClick={() => controller.select(m.id)}>
                  <span data-slot="community-globe-avatar" aria-hidden="true">
                    {m.photo ? (
                      <img alt="" decoding="async" src={m.photo} />
                    ) : null}
                    {m.initials}
                  </span>
                  <span aria-hidden="true"><b>{m.name}</b><small>{m.city}{' · '}{m.role}</small></span>
                  <span data-slot="community-globe-time" aria-hidden="true" data-awake={m.awake ? '' : undefined}><b>{m.time}</b><small>{m.state}</small></span>
                  <span data-slot="sr-only">{m.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </article>
      </div>
      <p data-slot="block-note" data-bar="">{state.count}{' · '}{state.awakeCount}</p>
    </section>
  )
}
