// Generated from registry/activity-feed/activity-feed.spec.mjs: edit the spec, then run `pnpm generate`.
// An activity feed: it loads, then shows who did what with reactions; Load more fetches the next page.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function ActivityFeed(props: ActivityFeedProps) {
  const controller = createActivityFeed({
    heading: props.heading,
    subheading: props.subheading,
    items: props.items,
    pageSize: props.pageSize,
    delay: props.delay,
    onMore: (event) => props.onMore?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.pageSize, (value) => controller.setPageSize(value))
  createEffect(() => props.delay, (value) => controller.setDelay(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'activity-feed', controller: controller, agent: {'actions':{'more':'Load the next page of activity.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="activity-feed" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="activity-feed-card" aria-busy={state().loading ? 'true' : 'false'}>
        <ul>
          <For each={state().list} keyed={(x: any) => x.id}>
            {(x$: () => any) => (
              <li>
                <span data-slot="social-post-avatar" aria-hidden="true">
                  <Show when={x$().avatar}>
                    <img alt="" decoding="async" src={x$().avatar} />
                  </Show>
                  {x$().initials}
                </span>
                <div>
                  <p>
                    <b>{x$().who}</b>
                    {' '}
                    {x$().action}
                    {' '}
                    <b>{x$().target}</b>
                  </p>
                  <small><RelativeTime date={x$().at} /></small>
                  <ReactionBar reactions={x$().reactions} />
                </div>
              </li>
            )}
          </For>
        </ul>
        <Show when={state().loading}>
          <div data-slot="activity-feed-loading"><Loader label="Loading activity" size="sm" /></div>
        </Show>
        <Show when={state().more}>
          <button type="button" data-slot="button" data-variant="outline" disabled={state().loading} onClick={() => controller.more()}>{state().moreLabel}</button>
        </Show>
        <Show when={state().end}>
          <p data-slot="block-note">That’s everything.</p>
        </Show>
      </div>
    </section>
  )
}
