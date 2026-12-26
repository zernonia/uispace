// Generated from registry/status-page/status-page.spec.mjs: edit the spec, then run `pnpm generate`.
// A public status page: the overall state, each component with uptime bars that rise in, and incidents whose earlier updates unfold as a timeline.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createStatusPage, type StatusComponent, type Incident } from '@uispace/core/blocks/status-page'

export interface StatusPageProps {
  brand: string
  components: StatusComponent[]
  incidents?: Incident[]
  onSubscribe?: (event: Record<string, never>) => void

  /** Added to the root element's classes. */
  class?: string
}

export function StatusPage(props: StatusPageProps) {
  const controller = createStatusPage({
    brand: props.brand,
    components: props.components,
    incidents: props.incidents,
    onSubscribe: (event) => props.onSubscribe?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.brand, (value) => controller.setBrand(value))
  createEffect(() => props.components, (value) => controller.setComponents(value))
  createEffect(() => props.incidents, (value) => controller.setIncidents(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'status-page', controller: controller, agent: {'actions':{'toggle':'Unfold or fold an incident’s earlier updates: pass its id.','follow':'Subscribe to status updates.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="status-page" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <header data-slot="status-page-head">
        <b>{state().brand}{' status'}</b>
        <button type="button" data-slot="button" data-variant="outline" data-size="sm" disabled={state().subscribed} onClick={() => controller.follow()}>
          <Show when={state().subscribed} fallback={<span>Subscribe to updates</span>}>
            <span>✓ Subscribed</span>
          </Show>
        </button>
      </header>
      <p data-slot="status-page-banner" role="status" data-state={state().state}><i aria-hidden="true"></i>{state().headline}</p>
      <ul data-slot="status-page-components">
        <For each={state().components} keyed={(c: any) => c.id}>
          {(c$: () => any) => (
            <li style={{ '--i': c$().i }}>
              <p>
                <b>{c$().name}</b>
                <span data-slot="status-page-state" data-state={c$().state}>{c$().word}</span>
              </p>
              <ol data-slot="status-page-days" aria-hidden="true">
                <For each={c$().days} keyed={(d: any) => d.id}>
                  {(d$: () => any) => (
                    <li data-day={d$().d} style={{ '--j': d$().j }}></li>
                  )}
                </For>
              </ol>
              <small><span>90 days ago</span>{c$().uptime}<span>Today</span></small>
            </li>
          )}
        </For>
      </ul>
      <div data-slot="status-page-incidents">
        <h3>Past incidents</h3>
        <Show when={state().quiet}>
          <p data-slot="status-page-quiet">No incidents in the last 90 days.</p>
        </Show>
        <For each={state().incidents} keyed={(x: any) => x.id}>
          {(x$: () => any) => (
            <article data-slot="status-page-incident" style={{ '--i': x$().i }}>
              <p data-slot="status-page-when">{x$().date}</p>
              <h4>{x$().title}</h4>
              <p>
                <span data-slot="status-page-step" data-step={x$().latestState}>{x$().latest}</span>
                {' '}
                {x$().summary}
              </p>
              <Show when={x$().more}>
                <button type="button" data-slot="status-page-more" aria-expanded={x$().open ? 'true' : 'false'} onClick={() => controller.toggle(x$().id)}>{x$().more}</button>
              </Show>
              <Show when={x$().open}>
                <ol data-slot="status-page-updates">
                  <For each={x$().earlier} keyed={(u: any) => u.id}>
                    {(u$: () => any) => (
                      <li style={{ '--j': u$().j }}>
                        <span data-slot="status-page-step" data-step={u$().state}>{u$().word}</span>
                        <small>{u$().time}</small>
                        <p>{u$().text}</p>
                      </li>
                    )}
                  </For>
                </ol>
              </Show>
            </article>
          )}
        </For>
      </div>
    </section>
  )
}
