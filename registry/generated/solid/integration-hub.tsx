// Generated from registry/integration-hub/integration-hub.spec.mjs: edit the spec, then run `pnpm generate`.
// An integration hub: switch integrations on and beams draw from them into your app.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function IntegrationHub(props: IntegrationHubProps) {
  const controller = createIntegrationHub({
    heading: props.heading,
    subheading: props.subheading,
    integrations: props.integrations,
    hub: props.hub,
    outputs: props.outputs,
    onToggle: (event) => props.onToggle?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.integrations, (value) => controller.setIntegrations(value))
  createEffect(() => props.hub, (value) => controller.setHub(value))
  createEffect(() => props.outputs, (value) => controller.setOutputs(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'integration-hub', controller: controller, agent: {'actions':{'toggle':'Switch an integration on or off: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="integration-hub" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="integration-hub-grid">
        <ul data-slot="integration-hub-list">
          <For each={state().list} keyed={(x: any) => x.id}>
            {(x$: () => any) => (
              <li>
                <span data-slot="integration-hub-icon" aria-hidden="true">{x$().icon}</span>
                <div><b>{x$().label}</b><small>{x$().text}</small></div>
                <button type="button" role="switch" data-slot="integration-hub-switch" aria-checked={x$().on ? 'true' : 'false'} aria-label={x$().label2} onClick={() => controller.toggle(x$().id)}><i></i></button>
              </li>
            )}
          </For>
        </ul>
        <article data-slot="block-panel" data-panel="flow">
          <header data-slot="block-panel-head">
            <h3>Data flow</h3>
            <span data-slot="block-note" aria-live="polite">{state().count}</span>
          </header>
          <AnimatedBeam from={state().from} to={state().to} hub={state().hub} />
        </article>
      </div>
    </section>
  )
}
