<script lang="ts">
  // Generated from registry/video-player/video-player.spec.mjs: edit the spec, then run `pnpm generate`.
  // A video player with its own controls: a big play button that shrinks away, a scrubber to click or drag, time, mute and full screen.
  import { onMount, untrack } from 'svelte'
  import { createVideoPlayer } from '@uispace/core/video-player'

  let { src, poster, caption, captions, captionsLang, duration, onplaychange, class: className }: {
    src?: string
    poster?: string
    caption?: string
    captions?: string
    captionsLang?: string
    duration?: number
    onplaychange?: (event: { playing: boolean }) => void
    class?: string
  } = $props()

  const controller = createVideoPlayer({
    src: untrack(() => src),
    poster: untrack(() => poster),
    caption: untrack(() => caption),
    captions: untrack(() => captions),
    captionsLang: untrack(() => captionsLang),
    duration: untrack(() => duration),
    onPlayChange: (event) => onplaychange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSrc(src))
  $effect(() => controller.setPoster(poster))
  $effect(() => controller.setCaption(caption))
  $effect(() => controller.setCaptions(captions))
  $effect(() => controller.setCaptionsLang(captionsLang))
  $effect(() => controller.setDuration(duration))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'video-player', controller: controller, agent: {'actions':{'toggle':'Play or pause.','mute':'Mute, or unmute.','fullscreen':'Go full screen, or leave it.','seek':'Jump to a time: pass seconds from the start.','skip':'Skip forward or back: pass seconds, negative to go back.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="video-player" data-us="" bind:this={root} data-playing={view.playing ? '' : undefined} data-started={view.started ? '' : undefined} class={className}>
  {#if view.hasSrc}
    <!-- svelte-ignore a11y_media_has_caption -->
    <video data-slot="video-player-video" preload="metadata" src={view.src} poster={view.poster}>
      {#if view.captions}
        <track kind="captions" label="Captions" src={view.captions} srclang={view.captionsLang} default={true} />
      {/if}
    </video>
  {:else}
    <div data-slot="video-player-stand-in" aria-hidden="true"><i></i><i></i><i></i></div>
  {/if}
  {#if view.caption}
    <figcaption data-slot="video-player-caption">{view.caption}</figcaption>
  {/if}
  <button type="button" data-slot="video-player-big" aria-label={view.label} onclick={() => controller.toggle()}></button>
  <div data-slot="video-player-controls">
    <button type="button" data-slot="video-player-play" aria-label={view.label} onclick={() => controller.toggle()}></button>
    <div data-slot="video-player-scrubber" role="slider" tabindex="0" aria-label="Seek" aria-valuemin="0" aria-valuemax={view.max} aria-valuenow={view.value} aria-valuetext={view.valueText} style:--progress={view.progress}><span data-slot="video-player-thumb"></span></div>
    <span data-slot="video-player-time">{view.now} / {view.total}</span>
    <button type="button" data-slot="video-player-mute" aria-label={view.muteLabel} aria-pressed={view.muted ? 'true' : 'false'} onclick={() => controller.mute()}></button>
    <button type="button" data-slot="video-player-full" aria-label="Full screen" onclick={() => controller.fullscreen()}></button>
  </div>
</figure>
