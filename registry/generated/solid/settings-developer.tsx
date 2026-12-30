// Generated from registry/settings-developer/settings-developer.spec.mjs: edit the spec, then run `pnpm generate`.
// Developer settings: the API key (rotating it updates the example request), usage on the plan and a first request to copy.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function SettingsDeveloper(props: SettingsDeveloperProps) {
  const controller = createSettingsDeveloper({
    heading: props.heading,
    subheading: props.subheading,
    apiKey: props.apiKey,
    usage: props.usage,
    endpoint: props.endpoint,
    plan: props.plan,
    onRotate: (event) => props.onRotate?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.apiKey, (value) => controller.setApiKey(value))
  createEffect(() => props.usage, (value) => controller.setUsage(value))
  createEffect(() => props.endpoint, (value) => controller.setEndpoint(value))
  createEffect(() => props.plan, (value) => controller.setPlan(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-developer', controller: controller, agent: {'actions':[],'secret':['key','code']} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="settings-developer" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="settings-developer-grid">
        <div data-slot="settings-developer-key" data-agent-secret="">
          <ApiKey name="Production" value={state().key} onRotate={($event) => controller.rotate($event.previous)} />
          <CodeBlock filename="request.sh" code={state().code} />
        </div>
        <UsageMeter items={state().usage} plan={state().plan} />
      </div>
    </section>
  )
}
