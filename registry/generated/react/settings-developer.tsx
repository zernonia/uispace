'use client'
// Generated from registry/settings-developer/settings-developer.spec.mjs: edit the spec, then run `pnpm generate`.
// Developer settings: the API key (rotating it updates the example request), usage on the plan and a first request to copy.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createSettingsDeveloper, type Usage } from '@uispace/core/blocks/settings-developer'
import { ApiKey } from './api-key'
import { CodeBlock } from './code-block'
import { UsageMeter } from './usage-meter'

export interface SettingsDeveloperProps {
  heading?: string
  subheading?: string
  apiKey: string
  usage: Usage[]
  endpoint?: string
  plan?: string
  onRotate?: (event: { previous: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function SettingsDeveloper(props: SettingsDeveloperProps) {
  const [controller] = useState(() => createSettingsDeveloper({ heading: props.heading, subheading: props.subheading, apiKey: props.apiKey, usage: props.usage, endpoint: props.endpoint, plan: props.plan }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onRotate: props.onRotate })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setApiKey(props.apiKey), [controller, props.apiKey])
  useEffect(() => controller.setUsage(props.usage), [controller, props.usage])
  useEffect(() => controller.setEndpoint(props.endpoint), [controller, props.endpoint])
  useEffect(() => controller.setPlan(props.plan), [controller, props.plan])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'settings-developer', controller: controller, agent: {'actions':[],'secret':['key','code']} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="settings-developer" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="settings-developer-grid">
        <div data-slot="settings-developer-key" data-agent-secret="">
          <ApiKey name="Production" value={state.key} onRotate={($event) => controller.rotate($event.previous)} />
          <CodeBlock filename="request.sh" code={state.code} />
        </div>
        <UsageMeter items={state.usage} plan={state.plan} />
      </div>
    </section>
  )
}
