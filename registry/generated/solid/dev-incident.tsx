// Generated from registry/dev-incident/dev-incident.spec.mjs: edit the spec, then run `pnpm generate`.
// An incident in progress: status and stage, responders, and a timeline; Post update moves it on until it is resolved.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function DevIncident(props: DevIncidentProps) {
  const controller = createDevIncident({
    heading: props.heading,
    subheading: props.subheading,
    title: props.title,
    steps: props.steps,
    current: props.current,
    lines: props.lines,
    responders: props.responders,
    updates: props.updates,
    onResolve: (event) => props.onResolve?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.steps, (value) => controller.setSteps(value))
  createEffect(() => props.current, (value) => controller.setCurrent(value))
  createEffect(() => props.lines, (value) => controller.setLines(value))
  createEffect(() => props.responders, (value) => controller.setResponders(value))
  createEffect(() => props.updates, (value) => controller.setUpdates(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dev-incident', controller: controller, agent: {'actions':{'next':'Post the next update, moving the incident on a stage.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="dev-incident" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="dev-incident-head">
        <div>
          <h3>{state().title}</h3>
          <Status status={state().status} label={state().statusLabel} />
        </div>
        <AvatarStack items={state().responders} max={4} />
      </div>
      <Steps items={state().steps} current={state().current} />
      <div data-slot="block-actions">
        <small>Timeline</small>
        <button type="button" data-slot="button" disabled={state().resolved} onClick={() => controller.next()}>{state().nextLabel}</button>
      </div>
      <LogViewer heading="incident" lines={state().lines} />
    </section>
  )
}
