'use client'
// Generated from registry/tool-call/tool-call.spec.mjs: edit the spec, then run `pnpm generate`.
// What an agent wants to run, with its inputs, and a clear Allow or Deny. Once it runs it folds to one line you can open for the result.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createToolCall, type ToolCallStatus } from '@uispace/core/tool-call'

export interface ToolCallProps {
  name: string
  status: ToolCallStatus
  summary?: string
  input?: Record<string, unknown>
  output?: string
  duration?: number
  allowAlways?: boolean
  onApprove?: (event: { always: boolean }) => void
  onDeny?: (event: object) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ToolCall(props: ToolCallProps) {
  const [controller] = useState(() => createToolCall({ name: props.name, status: props.status, summary: props.summary, input: props.input, output: props.output, duration: props.duration, allowAlways: props.allowAlways }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onApprove: props.onApprove, onDeny: props.onDeny })
  })
  useEffect(() => controller.setName(props.name), [controller, props.name])
  useEffect(() => controller.setStatus(props.status), [controller, props.status])
  useEffect(() => controller.setSummary(props.summary), [controller, props.summary])
  useEffect(() => controller.setInput(props.input), [controller, props.input])
  useEffect(() => controller.setOutput(props.output), [controller, props.output])
  useEffect(() => controller.setDuration(props.duration), [controller, props.duration])
  useEffect(() => controller.setAllowAlways(props.allowAlways), [controller, props.allowAlways])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'tool-call', controller: controller, agent: {'actions':{'toggle':'Open or fold the details.','approve':'Let the tool run.','deny':'Refuse to let it run.'},'confirm':{'approve':'Let this tool run?'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="tool-call" data-us="" ref={root} data-status={state.status} data-open={state.open ? '' : undefined} className={props.className}>
      <button type="button" data-slot="tool-call-head" aria-expanded={state.open ? 'true' : 'false'} onClick={() => controller.toggle()}>
        <span data-slot="tool-call-mark" aria-hidden="true"></span>
        <code>{state.name}</code>
        <span data-slot="tool-call-word">{state.word}</span>
        {state.time ? (
          <small>{state.time}</small>
        ) : null}
        <i data-slot="tool-call-caret" aria-hidden="true"></i>
      </button>
      <div data-slot="tool-call-panel" inert={state.open ? undefined : true}>
        <div data-slot="tool-call-body">
          {state.summary ? (
            <p>{state.summary}</p>
          ) : null}
          <dl data-slot="tool-call-input">
            {state.rows.map((r) => (
              <div key={r.key}><dt>{r.key}</dt><dd>{r.value}</dd></div>
            ))}
          </dl>
          {state.output ? (
            <pre data-slot="tool-call-output" tabIndex={0} aria-label="Result">{state.output}</pre>
          ) : null}
        </div>
      </div>
      <div data-slot="tool-call-ask" data-show={state.ask ? '' : undefined} inert={state.ask ? undefined : true}>
        <div>
          <button type="button" data-slot="tool-call-allow" data-agent-confirm="Let this tool run?" onClick={() => controller.approve(false)}>Allow once</button>
          {state.always ? (
            <button type="button" data-slot="tool-call-always" data-agent-confirm="Let this tool run?" onClick={() => controller.approve(true)}>Always allow</button>
          ) : null}
          <button type="button" data-slot="tool-call-deny" onClick={() => controller.deny()}>Deny</button>
        </div>
      </div>
    </section>
  )
}
