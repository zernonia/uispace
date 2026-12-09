<script lang="ts">
  // Generated from registry/video-player/video-player.spec.mjs: edit the spec, then run `pnpm generate`.
  // A video player with its own controls: a big play button that shrinks away, a scrubber to click or drag, time, mute and full screen.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createVideoPlayer } from '@uiverse/core/video-player'

  let { src, poster, caption, duration, onplaychange }: {
    src?: string
    poster?: string
    caption?: string
    duration?: number
    onplaychange?: (event: { playing: boolean }) => void
  } = $props()

  const controller = createVideoPlayer({
    src: untrack(() => src),
    poster: untrack(() => poster),
    caption: untrack(() => caption),
    duration: untrack(() => duration),
    onPlayChange: (event) => onplaychange?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSrc(src))
  $effect(() => controller.setPoster(poster))
  $effect(() => controller.setCaption(caption))
  $effect(() => controller.setDuration(duration))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="video-player" bind:this={root} data-playing={state.playing ? '' : undefined} data-started={state.started ? '' : undefined}>
  {#if state.hasSrc}
    <video data-slot="video-player-video" preload="metadata" src={state.src} poster={state.poster}></video>
  {:else}
    <div data-slot="video-player-stand-in" aria-hidden="true"><i></i><i></i><i></i></div>
  {/if}
  {#if state.caption}
    <figcaption data-slot="video-player-caption">{state.caption}</figcaption>
  {/if}
  <button type="button" data-slot="video-player-big" aria-label={state.label} onclick={() => controller.toggle()}></button>
  <div data-slot="video-player-controls">
    <button type="button" data-slot="video-player-play" aria-label={state.label} onclick={() => controller.toggle()}></button>
    <div data-slot="video-player-scrubber" role="slider" tabindex="0" aria-label="Seek" aria-valuemin="0" aria-valuemax={state.max} aria-valuenow={state.value} aria-valuetext={state.valueText} style:--progress={state.progress}><span data-slot="video-player-thumb"></span></div>
    <span data-slot="video-player-time">{state.now} / {state.total}</span>
    <button type="button" data-slot="video-player-mute" aria-label={state.muteLabel} aria-pressed={state.muted ? 'true' : 'false'} onclick={() => controller.mute()}></button>
    <button type="button" data-slot="video-player-full" aria-label="Full screen" onclick={() => controller.fullscreen()}></button>
  </div>
</figure>
