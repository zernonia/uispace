'use client'
// Generated from registry/changelog-timeline/changelog-timeline.spec.mjs: edit the spec, then run `pnpm generate`.
// Releases on a timeline whose line fills as you scroll down it, lighting each release as it passes; older ones load in below.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createChangelogTimeline, type Release } from '@uispace/core/blocks/changelog-timeline'

export interface ChangelogTimelineProps {
  title: string
  subtitle?: string
  items: Release[]
  limit?: number

  /** Added to the root element's classes. */
  className?: string
}

export function ChangelogTimeline(props: ChangelogTimelineProps) {
  const [controller] = useState(() => createChangelogTimeline({ title: props.title, subtitle: props.subtitle, items: props.items, limit: props.limit }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setLimit(props.limit), [controller, props.limit])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'changelog-timeline', controller: controller, agent: {'actions':{'more':'Load older releases.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="changelog-timeline" data-block="" data-us="" ref={root} className={props.className} style={{ '--progress': state.progress } as CSSProperties}>
      <header data-slot="block-head"><h2>{state.title}</h2><p>{state.subtitle}</p></header>
      <ol data-slot="changelog-timeline-list">
        {state.entries.map((e) => (
          <li key={e.id} data-slot="changelog-timeline-entry" data-id={e.id} data-passed={e.passed ? '' : undefined}>
            <div data-slot="changelog-timeline-when"><time dateTime={e.date}>{e.when}</time></div>
            <span data-slot="changelog-timeline-dot" aria-hidden="true"></span>
            <div data-slot="changelog-timeline-body">
              <p data-slot="changelog-timeline-tags">
                <span data-slot="changelog-timeline-version">{e.version}</span>
                <span data-slot="changelog-timeline-tag" data-tag={e.tag}>{e.tag}</span>
              </p>
              <h3>{e.title}</h3>
              <ul>
                {e.changes.map((c) => (
                  <li key={c.id}>{c.text}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      {state.more ? (
        <div data-slot="changelog-timeline-more">
          <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.more()}>{state.rest}</button>
        </div>
      ) : null}
    </section>
  )
}
