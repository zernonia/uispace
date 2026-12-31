// Generated from registry/clip-timeline/clip-timeline.spec.mjs: edit the spec, then run `pnpm generate`.
// The timeline of a video or sound editor: tracks of clips to drag, trim from either end, split at the playhead and play through, snapping to each other as they go.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createClipTimeline, type TimelineClip, type TimelineTrack } from '@uispace/core/clip-timeline'

export interface ClipTimelineProps {
  tracks: TimelineTrack[]
  clips: TimelineClip[]
  duration: number
  time?: number
  snap?: boolean
  label?: string
  onChange?: (event: { clips: TimelineClip[] }) => void
  onTimeChange?: (event: { time: number; playing: boolean }) => void
  onSelect?: (event: { clip: TimelineClip | null }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ClipTimeline(props: ClipTimelineProps) {
  const controller = createClipTimeline({
    tracks: props.tracks,
    clips: props.clips,
    duration: props.duration,
    time: props.time,
    snap: props.snap,
    label: props.label,
    onChange: (event) => props.onChange?.(event),
    onTimeChange: (event) => props.onTimeChange?.(event),
    onSelect: (event) => props.onSelect?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.tracks, (value) => controller.setTracks(value))
  createEffect(() => props.clips, (value) => controller.setClips(value))
  createEffect(() => props.duration, (value) => controller.setDuration(value))
  createEffect(() => props.time, (value) => controller.setTime(value))
  createEffect(() => props.snap, (value) => controller.setSnap(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'clip-timeline', controller: controller, agent: {'actions':{'toggle':'Play or pause.','seek':'Move the playhead: pass the seconds.','split':'Cut the chosen clip at the playhead.','remove':'Delete the chosen clip.','toggleSnap':'Snap to other clips, or move freely.','zoomBy':'Zoom: pass 2 for twice as close, 0.5 for half.'},'confirm':{'remove':'Delete this clip?'},'live':['clock','now','said','head','canSplit','playing','marks']} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="clip-timeline" data-us="" ref={root} aria-label={state().label} data-playing={state().playing ? '' : undefined} class={props.class}>
      <header data-slot="clip-timeline-bar">
        <button type="button" data-slot="clip-timeline-play" aria-label={state().playing ? 'Pause' : 'Play'} onClick={() => controller.toggle()}>
          <Show when={state().playing} fallback={<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.200v9.600L12.800 8Z"></path></svg>}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.500h2v9H5zM9 3.500h2v9H9z"></path></svg>
          </Show>
        </button>
        <span data-slot="clip-timeline-clock">
          <b>{state().clock}</b>
          <small>{' / ' + state().total}</small>
        </span>
        <span data-slot="clip-timeline-tools">
          <button type="button" data-slot="clip-timeline-tool" aria-label="Split at the playhead" disabled={!state().canSplit} onClick={() => controller.split()}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 2.500v11"></path>
              <path d="M5.500 5 2.500 8l3 3M10.500 5l3 3-3 3"></path>
            </svg>
          </button>
          <button type="button" data-slot="clip-timeline-tool" aria-label="Delete clip" data-agent-confirm="Delete this clip?" disabled={!state().picked} onClick={() => controller.remove()}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 4.500h10M6.500 4.500V3h3v1.500M4.500 4.500l.6 8.500h5.800l.6-8.500"></path>
            </svg>
          </button>
          <button type="button" data-slot="clip-timeline-tool" aria-label="Snap" aria-pressed={state().snapping ? 'true' : 'false'} onClick={() => controller.toggleSnap()}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 3v5a4 4 0 0 0 8 0V3M4 5.500h2.500M9.500 5.500H12M6.500 3v5a1.500 1.500 0 0 0 3 0V3M4 3h2.500M9.500 3H12"></path>
            </svg>
          </button>
          <button type="button" data-slot="clip-timeline-tool" aria-label="Zoom out" disabled={!state().canZoomOut} onClick={() => controller.zoomBy(0.625)}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8h8"></path></svg>
          </button>
          <button type="button" data-slot="clip-timeline-tool" aria-label="Zoom in" disabled={!state().canZoomIn} onClick={() => controller.zoomBy(1.6)}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8h8M8 4v8"></path></svg>
          </button>
        </span>
      </header>
      <div data-slot="clip-timeline-scroll">
        <div data-slot="clip-timeline-body" style={{ '--wide': state().wide, '--head': state().head }}>
          <div data-slot="clip-timeline-ruler" aria-hidden="true">
            <For each={state().marks} keyed={(m: any) => m.id}>
              {(m$: () => any) => (
                <span style={{ '--x': m$().x }}>{m$().text}</span>
              )}
            </For>
          </div>
          <For each={state().tracks} keyed={(t: any) => t.id}>
            {(t$: () => any) => (
              <div data-slot="clip-timeline-track" style={{ '--c': t$().color }}>
                <div data-slot="clip-timeline-name">
                  <Show when={t$().icon}>
                    <i aria-hidden="true">{t$().icon}</i>
                  </Show>
                  <span>{t$().label}</span>
                </div>
                <div data-slot="clip-timeline-lane" data-id={t$().id}>
                  <For each={t$().clips} keyed={(c: any) => c.id}>
                    {(c$: () => any) => (
                      <div data-slot="clip-timeline-clip" role="button" tabindex="0" data-id={c$().id} aria-label={c$().aria} aria-pressed={c$().picked ? 'true' : 'false'} data-held={c$().held || undefined} style={{ '--x': c$().x, '--w': c$().w }}>
                        <Show when={c$().image}>
                          <span data-slot="clip-timeline-film" aria-hidden="true" style={{ '--film': c$().image }}></span>
                        </Show>
                        <Show when={c$().wave}>
                          <svg data-slot="clip-timeline-wave" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={c$().wave}></path></svg>
                        </Show>
                        <span data-slot="clip-timeline-label" aria-hidden="true">{c$().label}</span>
                        <i data-edge="start" aria-hidden="true"></i>
                        <i data-edge="end" aria-hidden="true"></i>
                      </div>
                    )}
                  </For>
                </div>
              </div>
            )}
          </For>
          <Show when={state().guide}>
            <div data-slot="clip-timeline-guide" aria-hidden="true" style={{ '--x': state().guide }}></div>
          </Show>
          <div data-slot="clip-timeline-head" role="slider" tabindex="0" aria-label="Playhead" aria-valuemin="0" aria-valuemax={state().max} aria-valuenow={state().now} aria-valuetext={state().said}></div>
        </div>
      </div>
    </section>
  )
}
