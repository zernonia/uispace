'use client'
// Generated from registry/dashboard-activity/dashboard-activity.spec.mjs: edit the spec, then run `pnpm generate`.
// A live activity feed: while Live is on, new events slide in at the top and the counters tick up; pausing holds it still.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createDashboardActivity, type Activity } from '@uispace/core/blocks/dashboard-activity'

export interface DashboardActivityProps {
  heading?: string
  items: Activity[]
  incoming?: Omit<Activity, 'id' | 'time'>[]
  interval?: number

  /** Added to the root element's classes. */
  className?: string
}

export function DashboardActivity(props: DashboardActivityProps) {
  const [controller] = useState(() => createDashboardActivity({ heading: props.heading, items: props.items, incoming: props.incoming, interval: props.interval }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setIncoming(props.incoming), [controller, props.incoming])
  useEffect(() => controller.setInterval(props.interval), [controller, props.interval])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dashboard-activity', controller: controller, agent: {'actions':{'toggle':'Pause the live feed, or start it again.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="dashboard-activity" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} data-live={state.live ? '' : undefined} className={props.className}>
      <div data-slot="dashboard-activity-card">
        <header data-slot="dashboard-activity-head">
          <h2>{state.heading}</h2>
          <button type="button" data-slot="dashboard-activity-live" aria-pressed={state.live ? 'true' : 'false'} onClick={() => controller.toggle()}><i aria-hidden="true"></i>Live</button>
        </header>
        <dl data-slot="dashboard-activity-stats">
          {state.stats.map((s) => (
            <div key={s.id} data-kind={s.id}><dt>{s.label}</dt><dd>{s.n}</dd></div>
          ))}
        </dl>
        <ul data-slot="dashboard-activity-feed" aria-live="polite">
          {state.items.map((a) => (
            <li key={a.id} data-slot="dashboard-activity-item" data-kind={a.kind} data-fresh={a.fresh ? '' : undefined} style={{ '--i': a.i } as CSSProperties}>
              <span data-slot="dashboard-activity-avatar" aria-hidden="true">
                {a.avatar ? (
                  <img data-slot="dashboard-activity-image" alt="" draggable="false" decoding="async" src={a.avatar} />
                ) : null}
                {a.initials}
              </span>
              <p><b>{a.who}</b>{' '}{a.action}{' '}<b>{a.target}</b></p>
              <small>{a.time}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
