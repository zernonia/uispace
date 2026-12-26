// Generated from registry/audio-player/audio-player.spec.mjs: edit the spec, then run `pnpm generate`.
// Play and pause, a waveform you click or drag to seek that fills as it plays, and the time.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createAudioPlayer } from '@uispace/core/audio-player'

export interface AudioPlayerProps {
  src: string
  track?: string
  onPlayChange?: (event: { playing: boolean }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function AudioPlayer(props: AudioPlayerProps) {
  const controller = createAudioPlayer({
    src: props.src,
    track: props.track,
    onPlayChange: (event) => props.onPlayChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.src, (value) => controller.setSrc(value))
  createEffect(() => props.track, (value) => controller.setTrack(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'audio-player', controller: controller, agent: {'actions':{'toggle':'Play or pause.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="audio-player" data-us="" ref={root} data-playing={state().playing ? '' : undefined} class={props.class}>
      <button type="button" data-slot="audio-player-toggle" aria-label={state().playing ? 'Pause' : 'Play'} onClick={() => controller.toggle()}>
        <span data-slot="audio-player-icon" aria-hidden="true"></span>
      </button>
      <div data-slot="audio-player-body">
        <div data-slot="audio-player-wave" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-label={state().label} aria-valuenow={state().valueNow} aria-valuetext={state().valueText} style={{ '--n': state().bars.length }}>
          <For each={state().bars} keyed={(bar: any) => bar.id}>
            {(bar$: () => any) => (
              <i data-slot="audio-player-bar" style={{ '--h': bar$().h + '%', '--i': bar$().id }}></i>
            )}
          </For>
        </div>
        <div data-slot="audio-player-time"><span>{state().time}</span><span>{state().duration}</span></div>
      </div>
    </div>
  )
}
