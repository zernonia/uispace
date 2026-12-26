<script lang="ts">
  // Generated from registry/audio-player/audio-player.spec.mjs: edit the spec, then run `pnpm generate`.
  // Play and pause, a waveform you click or drag to seek that fills as it plays, and the time.
  import { onMount, untrack } from 'svelte'
  import { createAudioPlayer } from '@uispace/core/audio-player'

  let { src, track, onplaychange, class: className }: {
    src: string
    track?: string
    onplaychange?: (event: { playing: boolean }) => void
    class?: string
  } = $props()

  const controller = createAudioPlayer({
    src: untrack(() => src),
    track: untrack(() => track),
    onPlayChange: (event) => onplaychange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSrc(src))
  $effect(() => controller.setTrack(track))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'audio-player', controller: controller, agent: {'actions':{'toggle':'Play or pause.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="audio-player" data-us="" bind:this={root} data-playing={view.playing ? '' : undefined} class={className}>
  <button type="button" data-slot="audio-player-toggle" aria-label={view.playing ? 'Pause' : 'Play'} onclick={() => controller.toggle()}>
    <span data-slot="audio-player-icon" aria-hidden="true"></span>
  </button>
  <div data-slot="audio-player-body">
    <div data-slot="audio-player-wave" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-label={view.label} aria-valuenow={view.valueNow} aria-valuetext={view.valueText} style:--n={view.bars.length}>
      {#each view.bars as bar (bar.id)}
        <i data-slot="audio-player-bar" style:--h={bar.h + '%'} style:--i={bar.id}></i>
      {/each}
    </div>
    <div data-slot="audio-player-time"><span>{view.time}</span><span>{view.duration}</span></div>
  </div>
</div>
