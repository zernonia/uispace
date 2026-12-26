'use client'
// Generated from registry/dev-incident/dev-incident.spec.mjs: edit the spec, then run `pnpm generate`.
// An incident in progress: status and stage, responders, and a timeline; Post update moves it on until it is resolved.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createDevIncident, type Step, type LogLine, type Avatar } from '@uispace/core/blocks/dev-incident'
import { Status } from './status'
import { AvatarStack } from './avatar-stack'
import { Steps } from './steps'
import { LogViewer } from './log-viewer'

export interface DevIncidentProps {
  heading?: string
  subheading?: string
  title: string
  steps: Step[]
  current?: number
  lines: LogLine[]
  responders: Avatar[]
  updates?: string[]
  onResolve?: (event: { title: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function DevIncident(props: DevIncidentProps) {
  const [controller] = useState(() => createDevIncident({ heading: props.heading, subheading: props.subheading, title: props.title, steps: props.steps, current: props.current, lines: props.lines, responders: props.responders, updates: props.updates }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onResolve: props.onResolve })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSteps(props.steps), [controller, props.steps])
  useEffect(() => controller.setCurrent(props.current), [controller, props.current])
  useEffect(() => controller.setLines(props.lines), [controller, props.lines])
  useEffect(() => controller.setResponders(props.responders), [controller, props.responders])
  useEffect(() => controller.setUpdates(props.updates), [controller, props.updates])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dev-incident', controller: controller, agent: {'actions':{'next':'Post the next update, moving the incident on a stage.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="dev-incident" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="dev-incident-head">
        <div>
          <h3>{state.title}</h3>
          <Status status={state.status} label={state.statusLabel} />
        </div>
        <AvatarStack items={state.responders} max={4} />
      </div>
      <Steps items={state.steps} current={state.current} />
      <div data-slot="block-actions">
        <small>Timeline</small>
        <button type="button" data-slot="button" disabled={state.resolved} onClick={() => controller.next()}>{state.nextLabel}</button>
      </div>
      <LogViewer heading="incident" lines={state.lines} />
    </section>
  )
}
