<script lang="ts">
  // Generated from registry/audio-player/audio-player.spec.mjs: edit the spec, then run `pnpm generate`.
  // Play and pause, a waveform you click or drag to seek that fills as it plays, and the time.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createAudioPlayer } from '@uiverse/core/audio-player'

  let { src, track, onplaychange }: {
    src: string
    track?: string
    onplaychange?: (event: { playing: boolean }) => void
  } = $props()

  const controller = createAudioPlayer({
    src: untrack(() => src),
    track: untrack(() => track),
    onPlayChange: (event) => onplaychange?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSrc(src))
  $effect(() => controller.setTrack(track))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="audio-player" bind:this={root} data-playing={state.playing ? '' : undefined}>
  <button type="button" data-slot="audio-player-toggle" aria-label={state.playing ? 'Pause' : 'Play'} onclick={() => controller.toggle()}>
    <span data-slot="audio-player-icon" aria-hidden="true"></span>
  </button>
  <div data-slot="audio-player-body">
    <div data-slot="audio-player-wave" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-label={state.label} aria-valuenow={state.valueNow} aria-valuetext={state.valueText} style:--n={state.bars.length}>
      {#each state.bars as bar (bar.id)}
        <i data-slot="audio-player-bar" style:--h={bar.h + '%'} style:--i={bar.id}></i>
      {/each}
    </div>
    <div data-slot="audio-player-time"><span>{state.time}</span><span>{state.duration}</span></div>
  </div>
</div>
