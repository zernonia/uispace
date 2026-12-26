'use client'
// Generated from registry/podcast-episodes/podcast-episodes.spec.mjs: edit the spec, then run `pnpm generate`.
// A podcast’s episodes: the latest leads large, and playing one lights an equaliser on its cover while its progress bar runs.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createPodcastEpisodes, type Episode } from '@uispace/core/blocks/podcast-episodes'

export interface PodcastEpisodesProps {
  show: string
  heading?: string
  episodes: Episode[]
  onPlay?: (event: { id: string; playing: boolean }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function PodcastEpisodes(props: PodcastEpisodesProps) {
  const [controller] = useState(() => createPodcastEpisodes({ show: props.show, heading: props.heading, episodes: props.episodes }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onPlay: props.onPlay })
  })
  useEffect(() => controller.setShow(props.show), [controller, props.show])
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setEpisodes(props.episodes), [controller, props.episodes])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'podcast-episodes', controller: controller, agent: {'actions':{'toggle':'Play or pause an episode: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="podcast-episodes" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <header data-slot="podcast-episodes-head">
        <p data-slot="block-eyebrow">{state.show}</p>
        <h2>{state.heading}</h2>
      </header>
      {state.lead.map((e) => (
        <article key={e.id} data-slot="podcast-episodes-lead" data-playing={e.on ? '' : undefined} style={{ '--hue': e.hue } as CSSProperties}>
          <div data-slot="podcast-episodes-cover">
            {e.image ? (
              <img data-slot="podcast-episodes-image" alt="" draggable="false" decoding="async" src={e.image} />
            ) : null}
            <b>{e.number}</b>
            <span data-slot="podcast-episodes-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
          </div>
          <div data-slot="podcast-episodes-body">
            <small>{e.no}{' · '}{e.date}</small>
            <h3>{e.title}</h3>
            <p>{e.text}</p>
            <div data-slot="podcast-episodes-bar">
              <button type="button" data-slot="podcast-episodes-play" aria-pressed={e.on ? 'true' : 'false'} aria-label={e.label} onClick={() => controller.toggle(e.id)}><i aria-hidden="true"></i></button>
              <span data-slot="podcast-episodes-progress" style={{ '--pct': e.pct } as CSSProperties}></span>
              <small>{e.time}</small>
            </div>
          </div>
        </article>
      ))}
      <ol data-slot="podcast-episodes-list">
        {state.rest.map((e) => (
          <li key={e.id} data-playing={e.on ? '' : undefined} style={{ '--hue': e.hue, '--i': e.i } as CSSProperties}>
            <div data-slot="podcast-episodes-thumb">
              {e.image ? (
                <img data-slot="podcast-episodes-image" alt="" draggable="false" decoding="async" src={e.image} />
              ) : null}
              <b>{e.number}</b>
              <span data-slot="podcast-episodes-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
            </div>
            <div data-slot="podcast-episodes-row">
              <b>{e.title}</b>
              <small>{e.date}{' · '}{e.time}</small>
              <span data-slot="podcast-episodes-progress" style={{ '--pct': e.pct } as CSSProperties}></span>
            </div>
            <button type="button" data-slot="podcast-episodes-play" aria-pressed={e.on ? 'true' : 'false'} aria-label={e.label} onClick={() => controller.toggle(e.id)}><i aria-hidden="true"></i></button>
          </li>
        ))}
      </ol>
    </section>
  )
}
