'use client'
// Generated from registry/activity-feed/activity-feed.spec.mjs: edit the spec, then run `pnpm generate`.
// An activity feed: it loads, then shows who did what with reactions; Load more fetches the next page.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createActivityFeed, type FeedItem } from '@uispace/core/blocks/activity-feed'
import { RelativeTime } from './relative-time'
import { ReactionBar } from './reaction-bar'
import { Loader } from './loader'

export interface ActivityFeedProps {
  heading?: string
  subheading?: string
  items: FeedItem[]
  pageSize?: number
  delay?: number
  onMore?: (event: { shown: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ActivityFeed(props: ActivityFeedProps) {
  const [controller] = useState(() => createActivityFeed({ heading: props.heading, subheading: props.subheading, items: props.items, pageSize: props.pageSize, delay: props.delay }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onMore: props.onMore })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setPageSize(props.pageSize), [controller, props.pageSize])
  useEffect(() => controller.setDelay(props.delay), [controller, props.delay])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'activity-feed', controller: controller, agent: {'actions':{'more':'Load the next page of activity.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="activity-feed" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="activity-feed-card" aria-busy={state.loading ? 'true' : 'false'}>
        <ul>
          {state.list.map((x) => (
            <li key={x.id}>
              <span data-slot="social-post-avatar" aria-hidden="true">
                {x.avatar ? (
                  <img alt="" decoding="async" src={x.avatar} />
                ) : null}
                {x.initials}
              </span>
              <div>
                <p><b>{x.who}</b>{' '}{x.action}{' '}<b>{x.target}</b></p>
                <small><RelativeTime date={x.at} /></small>
                <ReactionBar reactions={x.reactions} />
              </div>
            </li>
          ))}
        </ul>
        {state.loading ? (
          <div data-slot="activity-feed-loading"><Loader label="Loading activity" size="sm" /></div>
        ) : null}
        {state.more ? (
          <button type="button" data-slot="button" data-variant="outline" disabled={state.loading} onClick={() => controller.more()}>{state.moreLabel}</button>
        ) : null}
        {state.end ? (
          <p data-slot="block-note">That’s everything.</p>
        ) : null}
      </div>
    </section>
  )
}
