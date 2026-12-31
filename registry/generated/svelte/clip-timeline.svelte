<script lang="ts">
  // Generated from registry/clip-timeline/clip-timeline.spec.mjs: edit the spec, then run `pnpm generate`.
  // The timeline of a video or sound editor: tracks of clips to drag, trim from either end, split at the playhead and play through, snapping to each other as they go.
  import { onMount, untrack } from 'svelte'
  import { createClipTimeline, type TimelineClip, type TimelineTrack } from '@uispace/core/clip-timeline'

  let { tracks, clips, duration, time, snap, label, onchange, ontimechange, onselect, class: className }: {
    tracks: TimelineTrack[]
    clips: TimelineClip[]
    duration: number
    time?: number
    snap?: boolean
    label?: string
    onchange?: (event: { clips: TimelineClip[] }) => void
    ontimechange?: (event: { time: number; playing: boolean }) => void
    onselect?: (event: { clip: TimelineClip | null }) => void
    class?: string
  } = $props()

  const controller = createClipTimeline({
    tracks: untrack(() => tracks),
    clips: untrack(() => clips),
    duration: untrack(() => duration),
    time: untrack(() => time),
    snap: untrack(() => snap),
    label: untrack(() => label),
    onChange: (event) => onchange?.(event),
    onTimeChange: (event) => ontimechange?.(event),
    onSelect: (event) => onselect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTracks(tracks))
  $effect(() => controller.setClips(clips))
  $effect(() => controller.setDuration(duration))
  $effect(() => controller.setTime(time))
  $effect(() => controller.setSnap(snap))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'clip-timeline', controller: controller, agent: {'actions':{'toggle':'Play or pause.','seek':'Move the playhead: pass the seconds.','split':'Cut the chosen clip at the playhead.','remove':'Delete the chosen clip.','toggleSnap':'Snap to other clips, or move freely.','zoomBy':'Zoom: pass 2 for twice as close, 0.5 for half.'},'confirm':{'remove':'Delete this clip?'},'live':['clock','now','said','head','canSplit','playing','marks']} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="clip-timeline" data-us="" bind:this={root} aria-label={view.label} data-playing={view.playing ? '' : undefined} class={className}>
  <header data-slot="clip-timeline-bar">
    <button type="button" data-slot="clip-timeline-play" aria-label={view.playing ? 'Pause' : 'Play'} onclick={() => controller.toggle()}>
      {#if view.playing}
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.500h2v9H5zM9 3.500h2v9H9z"></path></svg>
      {:else}
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.200v9.600L12.800 8Z"></path></svg>
      {/if}
    </button>
    <span data-slot="clip-timeline-clock"><b>{view.clock}</b><small>{' / ' + view.total}</small></span>
    <span data-slot="clip-timeline-tools">
      <button type="button" data-slot="clip-timeline-tool" aria-label="Split at the playhead" disabled={!view.canSplit} onclick={() => controller.split()}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M8 2.500v11"></path>
          <path d="M5.500 5 2.500 8l3 3M10.500 5l3 3-3 3"></path>
        </svg>
      </button>
      <button type="button" data-slot="clip-timeline-tool" aria-label="Delete clip" data-agent-confirm="Delete this clip?" disabled={!view.picked} onclick={() => controller.remove()}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 4.500h10M6.500 4.500V3h3v1.500M4.500 4.500l.6 8.500h5.800l.6-8.500"></path>
        </svg>
      </button>
      <button type="button" data-slot="clip-timeline-tool" aria-label="Snap" aria-pressed={view.snapping ? 'true' : 'false'} onclick={() => controller.toggleSnap()}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M4 3v5a4 4 0 0 0 8 0V3M4 5.500h2.500M9.500 5.500H12M6.500 3v5a1.500 1.500 0 0 0 3 0V3M4 3h2.500M9.500 3H12"></path>
        </svg>
      </button>
      <button type="button" data-slot="clip-timeline-tool" aria-label="Zoom out" disabled={!view.canZoomOut} onclick={() => controller.zoomBy(0.625)}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8h8"></path></svg>
      </button>
      <button type="button" data-slot="clip-timeline-tool" aria-label="Zoom in" disabled={!view.canZoomIn} onclick={() => controller.zoomBy(1.6)}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8h8M8 4v8"></path></svg>
      </button>
    </span>
  </header>
  <div data-slot="clip-timeline-scroll">
    <div data-slot="clip-timeline-body" style:--wide={view.wide} style:--head={view.head}>
      <div data-slot="clip-timeline-ruler" aria-hidden="true">
        {#each view.marks as m (m.id)}
          <span style:--x={m.x}>{m.text}</span>
        {/each}
      </div>
      {#each view.tracks as t (t.id)}
        <div data-slot="clip-timeline-track" style:--c={t.color}>
          <div data-slot="clip-timeline-name">
            {#if t.icon}
              <i aria-hidden="true">{t.icon}</i>
            {/if}
            <span>{t.label}</span>
          </div>
          <div data-slot="clip-timeline-lane" data-id={t.id}>
            {#each t.clips as c (c.id)}
              <div data-slot="clip-timeline-clip" role="button" tabindex="0" data-id={c.id} aria-label={c.aria} aria-pressed={c.picked ? 'true' : 'false'} data-held={c.held || undefined} style:--x={c.x} style:--w={c.w}>
                {#if c.image}
                  <span data-slot="clip-timeline-film" aria-hidden="true" style:--film={c.image}></span>
                {/if}
                {#if c.wave}
                  <svg data-slot="clip-timeline-wave" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={c.wave}></path></svg>
                {/if}
                <span data-slot="clip-timeline-label" aria-hidden="true">{c.label}</span>
                <i data-edge="start" aria-hidden="true"></i>
                <i data-edge="end" aria-hidden="true"></i>
              </div>
            {/each}
          </div>
        </div>
      {/each}
      {#if view.guide}
        <div data-slot="clip-timeline-guide" aria-hidden="true" style:--x={view.guide}></div>
      {/if}
      <div data-slot="clip-timeline-head" role="slider" tabindex="0" aria-label="Playhead" aria-valuemin="0" aria-valuemax={view.max} aria-valuenow={view.now} aria-valuetext={view.said}></div>
    </div>
  </div>
</section>
