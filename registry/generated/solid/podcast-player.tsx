// Generated from registry/podcast-player/podcast-player.spec.mjs: edit the spec, then run `pnpm generate`.
// A podcast player: the episode playing with its art and player, and the episodes to pick from.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createPodcastPlayer, type PlayerEpisode } from '@uispace/core/blocks/podcast-player'
import { AudioPlayer } from './audio-player'

export interface PodcastPlayerProps {
  heading?: string
  subheading?: string
  show: string
  src: string
  episodes: PlayerEpisode[]
  current?: string
  onPick?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function PodcastPlayer(props: PodcastPlayerProps) {
  const controller = createPodcastPlayer({
    heading: props.heading,
    subheading: props.subheading,
    show: props.show,
    src: props.src,
    episodes: props.episodes,
    current: props.current,
    onPick: (event) => props.onPick?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.show, (value) => controller.setShow(value))
  createEffect(() => props.src, (value) => controller.setSrc(value))
  createEffect(() => props.episodes, (value) => controller.setEpisodes(value))
  createEffect(() => props.current, (value) => controller.setCurrent(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'podcast-player', controller: controller, agent: {'actions':{'pick':'Play another episode: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="podcast-player" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="podcast-player-grid" data-playing={state().playing ? '' : undefined}>
        <div data-slot="podcast-player-now">
          <div data-slot="podcast-player-art" aria-hidden="true">
            <Show when={state().image}>
              <img alt="" decoding="async" src={state().image} />
            </Show>
            <i></i>
            <i></i>
            <i></i>
          </div>
          <p>
            <small>{state().show}{' · '}{state().number}</small>
            <b>{state().title}</b>
          </p>
          <AudioPlayer src={state().src} track={state().track} onPlayChange={($event) => controller.playing($event.playing)} />
        </div>
        <ol data-slot="podcast-player-list">
          <For each={state().list} keyed={(e: any) => e.id}>
            {(e$: () => any) => (
              <li>
                <button type="button" aria-current={e$().on ? 'true' : undefined} onClick={() => controller.pick(e$().id)}>
                  <span aria-hidden="true">{e$().number}</span>
                  <span data-slot="sr-only">{e$().label}</span>
                  <span aria-hidden="true"><b>{e$().title}</b><small>{e$().meta}</small></span>
                </button>
              </li>
            )}
          </For>
        </ol>
      </div>
    </section>
  )
}
