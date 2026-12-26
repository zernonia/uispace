'use client'
// Generated from registry/waveform-trimmer/waveform-trimmer.spec.mjs: edit the spec, then run `pnpm generate`.
// Trim a sound on its own waveform: pull two handles, keep the piece or cut it out, hear exactly that on a loop, and take it as a file.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createWaveformTrimmer, type TrimChange } from '@uispace/core/waveform-trimmer'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'

export interface WaveformTrimmerProps {
  src: string | Blob
  name?: string
  start?: number
  end?: number
  cut?: boolean
  loop?: boolean
  minLength?: number
  onChange?: (event: TrimChange) => void
  onSave?: (event: TrimChange & { file: Blob; name: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function WaveformTrimmer(props: WaveformTrimmerProps) {
  const [controller] = useState(() => createWaveformTrimmer({ src: props.src, name: props.name, start: props.start, end: props.end, cut: props.cut, loop: props.loop, minLength: props.minLength }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange, onSave: props.onSave })
  })
  useEffect(() => controller.setSrc(props.src), [controller, props.src])
  useEffect(() => controller.setName(props.name), [controller, props.name])
  useEffect(() => controller.setStart(props.start), [controller, props.start])
  useEffect(() => controller.setEnd(props.end), [controller, props.end])
  useEffect(() => controller.setCut(props.cut), [controller, props.cut])
  useEffect(() => controller.setLoop(props.loop), [controller, props.loop])
  useEffect(() => controller.setMinLength(props.minLength), [controller, props.minLength])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'waveform-trimmer', controller: controller, agent: {'actions':{'trim':'Set both ends in seconds: pass the start and the end.','mode':'Pass \'keep\' to keep what is between the handles, or \'cut\' to take it out.','toggle':'Play or stop the result.','toggleLoop':'Loop the result, or play it once.','save':'Make the file: it arrives in the save event.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="waveform-trimmer" role="group" data-us="" ref={root} aria-label={state.summary} data-status={state.status} data-cut={state.cut ? '' : undefined} data-playing={state.playing ? '' : undefined} data-holding={state.holding !== '' ? '' : undefined} className={props.className} style={{ '--a': state.a, '--b': state.b } as CSSProperties}>
      <header data-slot="waveform-trimmer-head">
        <span><b>{state.name}</b><small>{state.full}</small></span>
        <SegmentedControl data-part="waveform-trimmer-modes" aria-label="What to do with the piece" value={state.mode} onValueChange={($value: any) => controller.mode($value)}>
          <SegmentedControlIndicator></SegmentedControlIndicator>
          <SegmentedControlItem value="keep">Keep</SegmentedControlItem>
          <SegmentedControlItem value="cut">Cut out</SegmentedControlItem>
        </SegmentedControl>
      </header>
      <div data-slot="waveform-trimmer-track">
        <svg data-slot="waveform-trimmer-wave" viewBox="0 0 96 100" preserveAspectRatio="none" aria-hidden="true"><path d={state.path}></path></svg>
        <svg data-slot="waveform-trimmer-wave" data-in="" viewBox="0 0 96 100" preserveAspectRatio="none" aria-hidden="true"><path d={state.path}></path></svg>
        <div data-slot="waveform-trimmer-piece" aria-hidden="true"></div>
        <div data-slot="waveform-trimmer-handle" data-handle="start" role="slider" tabIndex={0} aria-label="Start" aria-orientation="horizontal" aria-valuenow={state.startNow} aria-valuemin={0} aria-valuemax={state.startMax} aria-valuetext={state.startText} data-held={state.holding === 'start' ? '' : undefined}>
          <i aria-hidden="true"></i>
          <span aria-hidden="true">{state.start}</span>
        </div>
        <div data-slot="waveform-trimmer-handle" data-handle="end" role="slider" tabIndex={0} aria-label="End" aria-orientation="horizontal" aria-valuenow={state.endNow} aria-valuemin={state.endMin} aria-valuemax={state.max} aria-valuetext={state.endText} data-held={state.holding === 'end' ? '' : undefined}>
          <i aria-hidden="true"></i>
          <span aria-hidden="true">{state.end}</span>
        </div>
        <div data-slot="waveform-trimmer-playhead" aria-hidden="true"></div>
        {!state.ready ? (
          <p data-slot="waveform-trimmer-wait" role="status">{state.message}</p>
        ) : null}
      </div>
      <footer data-slot="waveform-trimmer-foot">
        <button type="button" data-slot="waveform-trimmer-play" aria-label={state.playing ? 'Stop' : 'Play the result'} disabled={!state.ready} onClick={() => controller.toggle()}>
          {state.playing ? (
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.500 4.500h7v7h-7z"></path></svg>
          ) : (
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.200v9.600L12.800 8Z"></path></svg>
          )}
        </button>
        <button type="button" data-slot="waveform-trimmer-loop" aria-label="Loop" aria-pressed={state.loop ? 'true' : 'false'} onClick={() => controller.toggleLoop()}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 8.500V7a3 3 0 0 1 3-3h6.500"></path>
            <path d="m10.500 2 2 2-2 2"></path>
            <path d="M13 7.500V9a3 3 0 0 1-3 3H3.500"></path>
            <path d="m5.500 14-2-2 2-2"></path>
          </svg>
        </button>
        <span data-slot="waveform-trimmer-length"><small>Result</small><b>{state.length}</b></span>
        <button type="button" data-slot="button" data-variant="solid" disabled={!state.ready} onClick={() => controller.save()}>Save clip</button>
      </footer>
    </section>
  )
}
