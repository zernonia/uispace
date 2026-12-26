// Generated from registry/video-player/video-player.spec.mjs: edit the spec, then run `pnpm generate`.
// A video player with its own controls: a big play button that shrinks away, a scrubber to click or drag, time, mute and full screen.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function VideoPlayer(props: VideoPlayerProps) {
  const controller = createVideoPlayer({
    src: props.src,
    poster: props.poster,
    caption: props.caption,
    captions: props.captions,
    captionsLang: props.captionsLang,
    duration: props.duration,
    onPlayChange: (event) => props.onPlayChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.src, (value) => controller.setSrc(value))
  createEffect(() => props.poster, (value) => controller.setPoster(value))
  createEffect(() => props.caption, (value) => controller.setCaption(value))
  createEffect(() => props.captions, (value) => controller.setCaptions(value))
  createEffect(() => props.captionsLang, (value) => controller.setCaptionsLang(value))
  createEffect(() => props.duration, (value) => controller.setDuration(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'video-player', controller: controller, agent: {'actions':{'toggle':'Play or pause.','mute':'Mute, or unmute.','fullscreen':'Go full screen, or leave it.','seek':'Jump to a time: pass seconds from the start.','skip':'Skip forward or back: pass seconds, negative to go back.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="video-player" data-us="" ref={root} data-playing={state().playing ? '' : undefined} data-started={state().started ? '' : undefined} class={props.class}>
      <Show when={state().hasSrc} fallback={<div data-slot="video-player-stand-in" aria-hidden="true"><i></i><i></i><i></i></div>}>
        <video data-slot="video-player-video" preload="metadata" src={state().src} poster={state().poster}>
          <Show when={state().captions}>
            <track kind="captions" label="Captions" src={state().captions} srclang={state().captionsLang} default={true} />
          </Show>
        </video>
      </Show>
      <Show when={state().caption}>
        <figcaption data-slot="video-player-caption">{state().caption}</figcaption>
      </Show>
      <button type="button" data-slot="video-player-big" aria-label={state().label} onClick={() => controller.toggle()}></button>
      <div data-slot="video-player-controls">
        <button type="button" data-slot="video-player-play" aria-label={state().label} onClick={() => controller.toggle()}></button>
        <div data-slot="video-player-scrubber" role="slider" tabindex="0" aria-label="Seek" aria-valuemin="0" aria-valuemax={state().max} aria-valuenow={state().value} aria-valuetext={state().valueText} style={{ '--progress': state().progress }}><span data-slot="video-player-thumb"></span></div>
        <span data-slot="video-player-time">{state().now}{' / '}{state().total}</span>
        <button type="button" data-slot="video-player-mute" aria-label={state().muteLabel} aria-pressed={state().muted ? 'true' : 'false'} onClick={() => controller.mute()}></button>
        <button type="button" data-slot="video-player-full" aria-label="Full screen" onClick={() => controller.fullscreen()}></button>
      </div>
    </figure>
  )
}
