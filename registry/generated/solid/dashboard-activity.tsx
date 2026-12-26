// Generated from registry/dashboard-activity/dashboard-activity.spec.mjs: edit the spec, then run `pnpm generate`.
// A live activity feed: while Live is on, new events slide in at the top and the counters tick up; pausing holds it still.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createDashboardActivity, type Activity } from '@uispace/core/blocks/dashboard-activity'

export interface DashboardActivityProps {
  heading?: string
  items: Activity[]
  incoming?: Omit<Activity, 'id' | 'time'>[]
  interval?: number

  /** Added to the root element's classes. */
  class?: string
}

export function DashboardActivity(props: DashboardActivityProps) {
  const controller = createDashboardActivity({
    heading: props.heading,
    items: props.items,
    incoming: props.incoming,
    interval: props.interval,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.incoming, (value) => controller.setIncoming(value))
  createEffect(() => props.interval, (value) => controller.setInterval(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-activity', controller: controller, agent: {'actions':{'toggle':'Pause the live feed, or start it again.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="dashboard-activity" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} data-live={state().live ? '' : undefined} class={props.class}>
      <div data-slot="dashboard-activity-card">
        <header data-slot="dashboard-activity-head">
          <h2>{state().heading}</h2>
          <button type="button" data-slot="dashboard-activity-live" aria-pressed={state().live ? 'true' : 'false'} onClick={() => controller.toggle()}><i aria-hidden="true"></i>Live</button>
        </header>
        <dl data-slot="dashboard-activity-stats">
          <For each={state().stats} keyed={(s: any) => s.id}>
            {(s$: () => any) => (
              <div data-kind={s$().id}><dt>{s$().label}</dt><dd>{s$().n}</dd></div>
            )}
          </For>
        </dl>
        <ul data-slot="dashboard-activity-feed" aria-live="polite">
          <For each={state().items} keyed={(a: any) => a.id}>
            {(a$: () => any) => (
              <li data-slot="dashboard-activity-item" data-kind={a$().kind} data-fresh={a$().fresh ? '' : undefined} style={{ '--i': a$().i }}>
                <span data-slot="dashboard-activity-avatar" aria-hidden="true">
                  <Show when={a$().avatar}>
                    <img data-slot="dashboard-activity-image" alt="" draggable="false" decoding="async" src={a$().avatar} />
                  </Show>
                  {a$().initials}
                </span>
                <p>
                  <b>{a$().who}</b>
                  {' '}
                  {a$().action}
                  {' '}
                  <b>{a$().target}</b>
                </p>
                <small>{a$().time}</small>
              </li>
            )}
          </For>
        </ul>
      </div>
    </section>
  )
}
