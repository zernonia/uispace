// Generated from registry/tool-call/tool-call.spec.mjs: edit the spec, then run `pnpm generate`.
// What an agent wants to run, with its inputs, and a clear Allow or Deny. Once it runs it folds to one line you can open for the result.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function ToolCall(props: ToolCallProps) {
  const controller = createToolCall({
    name: props.name,
    status: props.status,
    summary: props.summary,
    input: props.input,
    output: props.output,
    duration: props.duration,
    allowAlways: props.allowAlways,
    onApprove: (event) => props.onApprove?.(event),
    onDeny: (event) => props.onDeny?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.name, (value) => controller.setName(value))
  createEffect(() => props.status, (value) => controller.setStatus(value))
  createEffect(() => props.summary, (value) => controller.setSummary(value))
  createEffect(() => props.input, (value) => controller.setInput(value))
  createEffect(() => props.output, (value) => controller.setOutput(value))
  createEffect(() => props.duration, (value) => controller.setDuration(value))
  createEffect(() => props.allowAlways, (value) => controller.setAllowAlways(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'tool-call', controller: controller, agent: {'actions':{'toggle':'Open or fold the details.','approve':'Let the tool run.','deny':'Refuse to let it run.'},'confirm':{'approve':'Let this tool run?'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="tool-call" data-us="" ref={root} data-status={state().status} data-open={state().open ? '' : undefined} class={props.class}>
      <button type="button" data-slot="tool-call-head" aria-expanded={state().open ? 'true' : 'false'} onClick={() => controller.toggle()}>
        <span data-slot="tool-call-mark" aria-hidden="true"></span>
        <code>{state().name}</code>
        <span data-slot="tool-call-word">{state().word}</span>
        <Show when={state().time}>
          <small>{state().time}</small>
        </Show>
        <i data-slot="tool-call-caret" aria-hidden="true"></i>
      </button>
      <div data-slot="tool-call-panel" inert={state().open ? undefined : true}>
        <div data-slot="tool-call-body">
          <Show when={state().summary}>
            <p>{state().summary}</p>
          </Show>
          <dl data-slot="tool-call-input">
            <For each={state().rows} keyed={(r: any) => r.key}>
              {(r$: () => any) => (
                <div><dt>{r$().key}</dt><dd>{r$().value}</dd></div>
              )}
            </For>
          </dl>
          <Show when={state().output}>
            <pre data-slot="tool-call-output" tabindex="0" aria-label="Result">{state().output}</pre>
          </Show>
        </div>
      </div>
      <div data-slot="tool-call-ask" data-show={state().ask ? '' : undefined} inert={state().ask ? undefined : true}>
        <div>
          <button type="button" data-slot="tool-call-allow" data-agent-confirm="Let this tool run?" onClick={() => controller.approve(false)}>Allow once</button>
          <Show when={state().always}>
            <button type="button" data-slot="tool-call-always" data-agent-confirm="Let this tool run?" onClick={() => controller.approve(true)}>Always allow</button>
          </Show>
          <button type="button" data-slot="tool-call-deny" onClick={() => controller.deny()}>Deny</button>
        </div>
      </div>
    </section>
  )
}
