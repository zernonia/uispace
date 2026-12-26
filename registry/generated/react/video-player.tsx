'use client'
// Generated from registry/video-player/video-player.spec.mjs: edit the spec, then run `pnpm generate`.
// A video player with its own controls: a big play button that shrinks away, a scrubber to click or drag, time, mute and full screen.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createVideoPlayer } from '@uispace/core/video-player'

export interface VideoPlayerProps {
  src?: string
  poster?: string
  caption?: string
  captions?: string
  captionsLang?: string
  duration?: number
  onPlayChange?: (event: { playing: boolean }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function VideoPlayer(props: VideoPlayerProps) {
  const [controller] = useState(() => createVideoPlayer({ src: props.src, poster: props.poster, caption: props.caption, captions: props.captions, captionsLang: props.captionsLang, duration: props.duration }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onPlayChange: props.onPlayChange })
  })
  useEffect(() => controller.setSrc(props.src), [controller, props.src])
  useEffect(() => controller.setPoster(props.poster), [controller, props.poster])
  useEffect(() => controller.setCaption(props.caption), [controller, props.caption])
  useEffect(() => controller.setCaptions(props.captions), [controller, props.captions])
  useEffect(() => controller.setCaptionsLang(props.captionsLang), [controller, props.captionsLang])
  useEffect(() => controller.setDuration(props.duration), [controller, props.duration])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'video-player', controller: controller, agent: {'actions':{'toggle':'Play or pause.','mute':'Mute, or unmute.','fullscreen':'Go full screen, or leave it.','seek':'Jump to a time: pass seconds from the start.','skip':'Skip forward or back: pass seconds, negative to go back.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="video-player" data-us="" ref={root} data-playing={state.playing ? '' : undefined} data-started={state.started ? '' : undefined} className={props.className}>
      {state.hasSrc ? (
        <video data-slot="video-player-video" preload="metadata" src={state.src} poster={state.poster}>
          {state.captions ? (
            <track kind="captions" label="Captions" src={state.captions} srcLang={state.captionsLang} default={true} />
          ) : null}
        </video>
      ) : (
        <div data-slot="video-player-stand-in" aria-hidden="true"><i></i><i></i><i></i></div>
      )}
      {state.caption ? (
        <figcaption data-slot="video-player-caption">{state.caption}</figcaption>
      ) : null}
      <button type="button" data-slot="video-player-big" aria-label={state.label} onClick={() => controller.toggle()}></button>
      <div data-slot="video-player-controls">
        <button type="button" data-slot="video-player-play" aria-label={state.label} onClick={() => controller.toggle()}></button>
        <div data-slot="video-player-scrubber" role="slider" tabIndex={0} aria-label="Seek" aria-valuemin={0} aria-valuemax={state.max} aria-valuenow={state.value} aria-valuetext={state.valueText} style={{ '--progress': state.progress } as CSSProperties}><span data-slot="video-player-thumb"></span></div>
        <span data-slot="video-player-time">{state.now}{' / '}{state.total}</span>
        <button type="button" data-slot="video-player-mute" aria-label={state.muteLabel} aria-pressed={state.muted ? 'true' : 'false'} onClick={() => controller.mute()}></button>
        <button type="button" data-slot="video-player-full" aria-label="Full screen" onClick={() => controller.fullscreen()}></button>
      </div>
    </figure>
  )
}
