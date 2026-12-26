'use client'
// Generated from registry/integration-hub/integration-hub.spec.mjs: edit the spec, then run `pnpm generate`.
// An integration hub: switch integrations on and beams draw from them into your app.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createIntegrationHub, type Integration, type BeamNode } from '@uispace/core/blocks/integration-hub'
import { AnimatedBeam } from './animated-beam'

export interface IntegrationHubProps {
  heading?: string
  subheading?: string
  integrations: Integration[]
  hub?: string
  outputs?: BeamNode[]
  onToggle?: (event: { id: string; on: boolean }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function IntegrationHub(props: IntegrationHubProps) {
  const [controller] = useState(() => createIntegrationHub({ heading: props.heading, subheading: props.subheading, integrations: props.integrations, hub: props.hub, outputs: props.outputs }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onToggle: props.onToggle })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setIntegrations(props.integrations), [controller, props.integrations])
  useEffect(() => controller.setHub(props.hub), [controller, props.hub])
  useEffect(() => controller.setOutputs(props.outputs), [controller, props.outputs])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'integration-hub', controller: controller, agent: {'actions':{'toggle':'Switch an integration on or off: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="integration-hub" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="integration-hub-grid">
        <ul data-slot="integration-hub-list">
          {state.list.map((x) => (
            <li key={x.id}>
              <span data-slot="integration-hub-icon" aria-hidden="true">{x.icon}</span>
              <div><b>{x.label}</b><small>{x.text}</small></div>
              <button type="button" role="switch" data-slot="integration-hub-switch" aria-checked={x.on ? 'true' : 'false'} aria-label={x.label2} onClick={() => controller.toggle(x.id)}><i></i></button>
            </li>
          ))}
        </ul>
        <article data-slot="block-panel" data-panel="flow">
          <header data-slot="block-panel-head">
            <h3>Data flow</h3>
            <span data-slot="block-note" aria-live="polite">{state.count}</span>
          </header>
          <AnimatedBeam from={state.from} to={state.to} hub={state.hub} />
        </article>
      </div>
    </section>
  )
}
