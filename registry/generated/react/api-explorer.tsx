'use client'
// Generated from registry/api-explorer/api-explorer.spec.mjs: edit the spec, then run `pnpm generate`.
// An API explorer: pick an endpoint, Send, and see the request and the JSON that comes back.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createApiExplorer, type Endpoint } from '@uispace/core/blocks/api-explorer'
import { NativeSelect } from './native-select'
import { Spinner } from './spinner'
import { CodeBlock } from './code-block'
import { JsonViewer } from './json-viewer'

export interface ApiExplorerProps {
  heading?: string
  subheading?: string
  endpoints: Endpoint[]
  base?: string
  onSend?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ApiExplorer(props: ApiExplorerProps) {
  const [controller] = useState(() => createApiExplorer({ heading: props.heading, subheading: props.subheading, endpoints: props.endpoints, base: props.base }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSend: props.onSend })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setEndpoints(props.endpoints), [controller, props.endpoints])
  useEffect(() => controller.setBase(props.base), [controller, props.base])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'api-explorer', controller: controller, agent: {'actions':{'pick':'Choose an endpoint: pass its id.','send':'Send the request for the chosen endpoint and show the response.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="api-explorer" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="api-explorer-bar">
        <NativeSelect options={state.options} value={state.id} onValueChange={($event) => controller.pick($event.value)} />
        <button type="button" data-slot="button" data-variant="solid" disabled={state.loading} onClick={() => controller.send()}>
          {state.loading ? (
            <Spinner size="sm" label="Sending" />
          ) : null}
          Send
        </button>
        <span data-slot="block-note" aria-live="polite">{state.status}</span>
      </div>
      <div data-slot="api-explorer-grid">
        <CodeBlock filename="request.sh" code={state.code} />
        {state.sent ? (
          <JsonViewer label="response" data={state.response} expand={2} />
        ) : (
          <p data-slot="api-explorer-empty">{state.label}{' — press Send to see the response.'}</p>
        )}
      </div>
    </section>
  )
}
