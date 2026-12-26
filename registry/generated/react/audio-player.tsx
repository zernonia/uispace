'use client'
// Generated from registry/audio-player/audio-player.spec.mjs: edit the spec, then run `pnpm generate`.
// Play and pause, a waveform you click or drag to seek that fills as it plays, and the time.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createAudioPlayer } from '@uispace/core/audio-player'

export interface AudioPlayerProps {
  src: string
  track?: string
  onPlayChange?: (event: { playing: boolean }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function AudioPlayer(props: AudioPlayerProps) {
  const [controller] = useState(() => createAudioPlayer({ src: props.src, track: props.track }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onPlayChange: props.onPlayChange })
  })
  useEffect(() => controller.setSrc(props.src), [controller, props.src])
  useEffect(() => controller.setTrack(props.track), [controller, props.track])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'audio-player', controller: controller, agent: {'actions':{'toggle':'Play or pause.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="audio-player" data-us="" ref={root} data-playing={state.playing ? '' : undefined} className={props.className}>
      <button type="button" data-slot="audio-player-toggle" aria-label={state.playing ? 'Pause' : 'Play'} onClick={() => controller.toggle()}>
        <span data-slot="audio-player-icon" aria-hidden="true"></span>
      </button>
      <div data-slot="audio-player-body">
        <div data-slot="audio-player-wave" role="slider" tabIndex={0} aria-valuemin={0} aria-valuemax={100} aria-label={state.label} aria-valuenow={state.valueNow} aria-valuetext={state.valueText} style={{ '--n': state.bars.length } as CSSProperties}>
          {state.bars.map((bar) => (
            <i key={bar.id} data-slot="audio-player-bar" style={{ '--h': bar.h + '%', '--i': bar.id } as CSSProperties}></i>
          ))}
        </div>
        <div data-slot="audio-player-time"><span>{state.time}</span><span>{state.duration}</span></div>
      </div>
    </div>
  )
}
