// Generated from registry/changelog-timeline/changelog-timeline.spec.mjs: edit the spec, then run `pnpm generate`.
// Releases on a timeline whose line fills as you scroll down it, lighting each release as it passes; older ones load in below.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createChangelogTimeline, type Release } from '@uispace/core/blocks/changelog-timeline'

export interface ChangelogTimelineProps {
  title: string
  subtitle?: string
  items: Release[]
  limit?: number

  /** Added to the root element's classes. */
  class?: string
}

export function ChangelogTimeline(props: ChangelogTimelineProps) {
  const controller = createChangelogTimeline({
    title: props.title,
    subtitle: props.subtitle,
    items: props.items,
    limit: props.limit,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.limit, (value) => controller.setLimit(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'changelog-timeline', controller: controller, agent: {'actions':{'more':'Load older releases.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="changelog-timeline" data-block="" data-us="" ref={root} class={props.class} style={{ '--progress': state().progress }}>
      <header data-slot="block-head"><h2>{state().title}</h2><p>{state().subtitle}</p></header>
      <ol data-slot="changelog-timeline-list">
        <For each={state().entries} keyed={(e: any) => e.id}>
          {(e$: () => any) => (
            <li data-slot="changelog-timeline-entry" data-id={e$().id} data-passed={e$().passed ? '' : undefined}>
              <div data-slot="changelog-timeline-when"><time datetime={e$().date}>{e$().when}</time></div>
              <span data-slot="changelog-timeline-dot" aria-hidden="true"></span>
              <div data-slot="changelog-timeline-body">
                <p data-slot="changelog-timeline-tags">
                  <span data-slot="changelog-timeline-version">{e$().version}</span>
                  <span data-slot="changelog-timeline-tag" data-tag={e$().tag}>{e$().tag}</span>
                </p>
                <h3>{e$().title}</h3>
                <ul>
                  <For each={e$().changes} keyed={(c: any) => c.id}>
                    {(c$: () => any) => (
                      <li>{c$().text}</li>
                    )}
                  </For>
                </ul>
              </div>
            </li>
          )}
        </For>
      </ol>
      <Show when={state().more}>
        <div data-slot="changelog-timeline-more">
          <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.more()}>{state().rest}</button>
        </div>
      </Show>
    </section>
  )
}
