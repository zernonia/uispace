'use client'
// Generated from registry/careers-list/careers-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Open roles with team chips and a search that filter as you type, a count that follows, and rows whose arrow slides on hover.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createCareersList, type Job } from '@uispace/core/blocks/careers-list'

import { Radio, RadioGroup } from '@ui-sdk/react/radio'

export interface CareersListProps {
  heading: string
  subheading?: string
  jobs: Job[]
  onApply?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function CareersList(props: CareersListProps) {
  const [controller] = useState(() => createCareersList({ heading: props.heading, subheading: props.subheading, jobs: props.jobs }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onApply: props.onApply })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setJobs(props.jobs), [controller, props.jobs])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'careers-list', controller: controller, agent: {'actions':{'team':'Show one team’s roles: pass the team id from state.','apply':'Start an application for a role: pass the role id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="careers-list" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      <div data-slot="careers-list-tools">
        <RadioGroup data-part="careers-list-teams" data-variant="chips" aria-label="Team" value={state.teamPick} onValueChange={($value: any) => controller.team($value)}>
          {state.teams.map((t) => (
            <Radio key={t.id} value={t.id}>{t.label}<small>{t.n}</small></Radio>
          ))}
        </RadioGroup>
        <label data-slot="careers-list-search">
          <span aria-hidden="true"></span>
          <input type="search" placeholder="Search roles" aria-label="Search roles" />
        </label>
      </div>
      <p data-slot="careers-list-count" aria-live="polite">{state.count}</p>
      <ul data-slot="careers-list-jobs">
        {state.jobs.map((j) => (
          <li key={j.id} style={{ '--i': j.i } as CSSProperties}>
            <button type="button" data-slot="careers-list-job" onClick={() => controller.apply(j.id)}>
              <span data-slot="careers-list-title">
                <b>{j.title}</b>
                {j.isNew ? (
                  <em>New</em>
                ) : null}
              </span>
              <span data-slot="careers-list-team">{j.team}</span>
              <span data-slot="careers-list-where">{j.location}{' · '}{j.type}</span>
              <i aria-hidden="true"></i>
            </button>
          </li>
        ))}
      </ul>
      {state.empty ? (
        <p data-slot="careers-list-empty">No roles match. Try another team or search.</p>
      ) : null}
    </section>
  )
}
