// Generated from registry/api-explorer/api-explorer.spec.mjs: edit the spec, then run `pnpm generate`.
// An API explorer: pick an endpoint, Send, and see the request and the JSON that comes back.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function ApiExplorer(props: ApiExplorerProps) {
  const controller = createApiExplorer({
    heading: props.heading,
    subheading: props.subheading,
    endpoints: props.endpoints,
    base: props.base,
    onSend: (event) => props.onSend?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.endpoints, (value) => controller.setEndpoints(value))
  createEffect(() => props.base, (value) => controller.setBase(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'api-explorer', controller: controller, agent: {'actions':{'pick':'Choose an endpoint: pass its id.','send':'Send the request for the chosen endpoint and show the response.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="api-explorer" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="api-explorer-bar">
        <NativeSelect options={state().options} value={state().id} onValueChange={($event) => controller.pick($event.value)} />
        <button type="button" data-slot="button" data-variant="solid" disabled={state().loading} onClick={() => controller.send()}>
          <Show when={state().loading}>
            <Spinner size="sm" label="Sending" />
          </Show>
          Send
        </button>
        <span data-slot="block-note" aria-live="polite">{state().status}</span>
      </div>
      <div data-slot="api-explorer-grid">
        <CodeBlock filename="request.sh" code={state().code} />
        <Show when={state().sent} fallback={<p data-slot="api-explorer-empty">{state().label}{' — press Send to see the response.'}</p>}>
          <JsonViewer label="response" data={state().response} expand={2} />
        </Show>
      </div>
    </section>
  )
}
