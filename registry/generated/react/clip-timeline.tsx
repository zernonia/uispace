'use client'
// Generated from registry/clip-timeline/clip-timeline.spec.mjs: edit the spec, then run `pnpm generate`.
// The timeline of a video or sound editor: tracks of clips to drag, trim from either end, split at the playhead and play through, snapping to each other as they go.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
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
  className?: string
}

export function ClipTimeline(props: ClipTimelineProps) {
  const [controller] = useState(() => createClipTimeline({ tracks: props.tracks, clips: props.clips, duration: props.duration, time: props.time, snap: props.snap, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange, onTimeChange: props.onTimeChange, onSelect: props.onSelect })
  })
  useEffect(() => controller.setTracks(props.tracks), [controller, props.tracks])
  useEffect(() => controller.setClips(props.clips), [controller, props.clips])
  useEffect(() => controller.setDuration(props.duration), [controller, props.duration])
  useEffect(() => controller.setTime(props.time), [controller, props.time])
  useEffect(() => controller.setSnap(props.snap), [controller, props.snap])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'clip-timeline', controller: controller, agent: {'actions':{'toggle':'Play or pause.','seek':'Move the playhead: pass the seconds.','split':'Cut the chosen clip at the playhead.','remove':'Delete the chosen clip.','toggleSnap':'Snap to other clips, or move freely.','zoomBy':'Zoom: pass 2 for twice as close, 0.5 for half.'},'confirm':{'remove':'Delete this clip?'},'live':['clock','now','said','head','canSplit','playing','marks']} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="clip-timeline" data-us="" ref={root} aria-label={state.label} data-playing={state.playing ? '' : undefined} className={props.className}>
      <header data-slot="clip-timeline-bar">
        <button type="button" data-slot="clip-timeline-play" aria-label={state.playing ? 'Pause' : 'Play'} onClick={() => controller.toggle()}>
          {state.playing ? (
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.500h2v9H5zM9 3.500h2v9H9z"></path></svg>
          ) : (
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.200v9.600L12.800 8Z"></path></svg>
          )}
        </button>
        <span data-slot="clip-timeline-clock"><b>{state.clock}</b><small>{' / ' + state.total}</small></span>
        <span data-slot="clip-timeline-tools">
          <button type="button" data-slot="clip-timeline-tool" aria-label="Split at the playhead" disabled={!state.canSplit} onClick={() => controller.split()}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 2.500v11"></path>
              <path d="M5.500 5 2.500 8l3 3M10.500 5l3 3-3 3"></path>
            </svg>
          </button>
          <button type="button" data-slot="clip-timeline-tool" aria-label="Delete clip" data-agent-confirm="Delete this clip?" disabled={!state.picked} onClick={() => controller.remove()}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 4.500h10M6.500 4.500V3h3v1.500M4.500 4.500l.6 8.500h5.800l.6-8.500"></path>
            </svg>
          </button>
          <button type="button" data-slot="clip-timeline-tool" aria-label="Snap" aria-pressed={state.snapping ? 'true' : 'false'} onClick={() => controller.toggleSnap()}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 3v5a4 4 0 0 0 8 0V3M4 5.500h2.500M9.500 5.500H12M6.500 3v5a1.500 1.500 0 0 0 3 0V3M4 3h2.500M9.500 3H12"></path>
            </svg>
          </button>
          <button type="button" data-slot="clip-timeline-tool" aria-label="Zoom out" disabled={!state.canZoomOut} onClick={() => controller.zoomBy(0.625)}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8h8"></path></svg>
          </button>
          <button type="button" data-slot="clip-timeline-tool" aria-label="Zoom in" disabled={!state.canZoomIn} onClick={() => controller.zoomBy(1.6)}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8h8M8 4v8"></path></svg>
          </button>
        </span>
      </header>
      <div data-slot="clip-timeline-scroll">
        <div data-slot="clip-timeline-body" style={{ '--wide': state.wide, '--head': state.head } as CSSProperties}>
          <div data-slot="clip-timeline-ruler" aria-hidden="true">
            {state.marks.map((m) => (
              <span key={m.id} style={{ '--x': m.x } as CSSProperties}>{m.text}</span>
            ))}
          </div>
          {state.tracks.map((t) => (
            <div key={t.id} data-slot="clip-timeline-track" style={{ '--c': t.color } as CSSProperties}>
              <div data-slot="clip-timeline-name">
                {t.icon ? (
                  <i aria-hidden="true">{t.icon}</i>
                ) : null}
                <span>{t.label}</span>
              </div>
              <div data-slot="clip-timeline-lane" data-id={t.id}>
                {t.clips.map((c) => (
                  <div key={c.id} data-slot="clip-timeline-clip" role="button" tabIndex={0} data-id={c.id} aria-label={c.aria} aria-pressed={c.picked ? 'true' : 'false'} data-held={c.held || undefined} style={{ '--x': c.x, '--w': c.w } as CSSProperties}>
                    {c.image ? (
                      <span data-slot="clip-timeline-film" aria-hidden="true" style={{ '--film': c.image } as CSSProperties}></span>
                    ) : null}
                    {c.wave ? (
                      <svg data-slot="clip-timeline-wave" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={c.wave}></path></svg>
                    ) : null}
                    <span data-slot="clip-timeline-label" aria-hidden="true">{c.label}</span>
                    <i data-edge="start" aria-hidden="true"></i>
                    <i data-edge="end" aria-hidden="true"></i>
                  </div>
                ))}
              </div>
            </div>
          ))}
          {state.guide ? (
            <div data-slot="clip-timeline-guide" aria-hidden="true" style={{ '--x': state.guide } as CSSProperties}></div>
          ) : null}
          <div data-slot="clip-timeline-head" role="slider" tabIndex={0} aria-label="Playhead" aria-valuemin={0} aria-valuemax={state.max} aria-valuenow={state.now} aria-valuetext={state.said}></div>
        </div>
      </div>
    </section>
  )
}
