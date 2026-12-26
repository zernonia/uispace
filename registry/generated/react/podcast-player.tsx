'use client'
// Generated from registry/podcast-player/podcast-player.spec.mjs: edit the spec, then run `pnpm generate`.
// A podcast player: the episode playing with its art and player, and the episodes to pick from.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function PodcastPlayer(props: PodcastPlayerProps) {
  const [controller] = useState(() => createPodcastPlayer({ heading: props.heading, subheading: props.subheading, show: props.show, src: props.src, episodes: props.episodes, current: props.current }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onPick: props.onPick })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setShow(props.show), [controller, props.show])
  useEffect(() => controller.setSrc(props.src), [controller, props.src])
  useEffect(() => controller.setEpisodes(props.episodes), [controller, props.episodes])
  useEffect(() => controller.setCurrent(props.current), [controller, props.current])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'podcast-player', controller: controller, agent: {'actions':{'pick':'Play another episode: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="podcast-player" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="podcast-player-grid" data-playing={state.playing ? '' : undefined}>
        <div data-slot="podcast-player-now">
          <div data-slot="podcast-player-art" aria-hidden="true">
            {state.image ? (
              <img alt="" decoding="async" src={state.image} />
            ) : null}
            <i></i>
            <i></i>
            <i></i>
          </div>
          <p>
            <small>{state.show}{' · '}{state.number}</small>
            <b>{state.title}</b>
          </p>
          <AudioPlayer src={state.src} track={state.track} onPlayChange={($event) => controller.playing($event.playing)} />
        </div>
        <ol data-slot="podcast-player-list">
          {state.list.map((e) => (
            <li key={e.id}>
              <button type="button" aria-current={e.on ? 'true' : undefined} onClick={() => controller.pick(e.id)}>
                <span aria-hidden="true">{e.number}</span>
                <span data-slot="sr-only">{e.label}</span>
                <span aria-hidden="true"><b>{e.title}</b><small>{e.meta}</small></span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
