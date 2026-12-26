// Generated from registry/podcast-episodes/podcast-episodes.spec.mjs: edit the spec, then run `pnpm generate`.
// A podcast’s episodes: the latest leads large, and playing one lights an equaliser on its cover while its progress bar runs.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createPodcastEpisodes, type Episode } from '@uispace/core/blocks/podcast-episodes'

export interface PodcastEpisodesProps {
  show: string
  heading?: string
  episodes: Episode[]
  onPlay?: (event: { id: string; playing: boolean }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function PodcastEpisodes(props: PodcastEpisodesProps) {
  const controller = createPodcastEpisodes({
    show: props.show,
    heading: props.heading,
    episodes: props.episodes,
    onPlay: (event) => props.onPlay?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.show, (value) => controller.setShow(value))
  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.episodes, (value) => controller.setEpisodes(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'podcast-episodes', controller: controller, agent: {'actions':{'toggle':'Play or pause an episode: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="podcast-episodes" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <header data-slot="podcast-episodes-head">
        <p data-slot="block-eyebrow">{state().show}</p>
        <h2>{state().heading}</h2>
      </header>
      <For each={state().lead} keyed={(e: any) => e.id}>
        {(e$: () => any) => (
          <article data-slot="podcast-episodes-lead" data-playing={e$().on ? '' : undefined} style={{ '--hue': e$().hue }}>
            <div data-slot="podcast-episodes-cover">
              <Show when={e$().image}>
                <img data-slot="podcast-episodes-image" alt="" draggable="false" decoding="async" src={e$().image} />
              </Show>
              <b>{e$().number}</b>
              <span data-slot="podcast-episodes-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
            </div>
            <div data-slot="podcast-episodes-body">
              <small>{e$().no}{' · '}{e$().date}</small>
              <h3>{e$().title}</h3>
              <p>{e$().text}</p>
              <div data-slot="podcast-episodes-bar">
                <button type="button" data-slot="podcast-episodes-play" aria-pressed={e$().on ? 'true' : 'false'} aria-label={e$().label} onClick={() => controller.toggle(e$().id)}><i aria-hidden="true"></i></button>
                <span data-slot="podcast-episodes-progress" style={{ '--pct': e$().pct }}></span>
                <small>{e$().time}</small>
              </div>
            </div>
          </article>
        )}
      </For>
      <ol data-slot="podcast-episodes-list">
        <For each={state().rest} keyed={(e: any) => e.id}>
          {(e$: () => any) => (
            <li data-playing={e$().on ? '' : undefined} style={{ '--hue': e$().hue, '--i': e$().i }}>
              <div data-slot="podcast-episodes-thumb">
                <Show when={e$().image}>
                  <img data-slot="podcast-episodes-image" alt="" draggable="false" decoding="async" src={e$().image} />
                </Show>
                <b>{e$().number}</b>
                <span data-slot="podcast-episodes-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
              </div>
              <div data-slot="podcast-episodes-row">
                <b>{e$().title}</b>
                <small>{e$().date}{' · '}{e$().time}</small>
                <span data-slot="podcast-episodes-progress" style={{ '--pct': e$().pct }}></span>
              </div>
              <button type="button" data-slot="podcast-episodes-play" aria-pressed={e$().on ? 'true' : 'false'} aria-label={e$().label} onClick={() => controller.toggle(e$().id)}><i aria-hidden="true"></i></button>
            </li>
          )}
        </For>
      </ol>
    </section>
  )
}
