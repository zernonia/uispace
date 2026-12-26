'use client'
// Generated from registry/schedule-editor/schedule-editor.spec.mjs: edit the spec, then run `pnpm generate`.
// Pick when something repeats in plain choices, read it back as a sentence, and get the cron rule. Shows the next runs too.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createScheduleEditor } from '@uispace/core/schedule-editor'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'

export interface ScheduleEditorProps {
  value?: string
  label?: string
  runs?: number
  from?: string
  onValueChange?: (event: { value: string; text: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ScheduleEditor(props: ScheduleEditorProps) {
  const [controller] = useState(() => createScheduleEditor({ value: props.value, label: props.label, runs: props.runs, from: props.from }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onValueChange: props.onValueChange })
  })
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setRuns(props.runs), [controller, props.runs])
  useEffect(() => controller.setFrom(props.from), [controller, props.from])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'schedule-editor', controller: controller, agent: {'actions':{'repeat':'How often it runs: pass \'hour\', \'day\', \'week\' or \'month\'.','day':'Add or drop a weekday: pass 0 (Sunday) to 6 (Saturday).','at':'The time of day: pass \'HH:MM\'.','minutePast':'For hourly runs, the minute past the hour: pass 0 to 59.','onDate':'For monthly runs, the day of the month: pass 1 to 31.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="schedule-editor" role="group" data-us="" ref={root} aria-label={state.label} className={props.className}>
      <div data-slot="schedule-editor-row">
        <span data-slot="schedule-editor-label">Every</span>
        <SegmentedControl data-part="schedule-editor-every" aria-label="Repeat every" value={state.every} onValueChange={($value: any) => controller.repeat($value)}>
          <SegmentedControlIndicator></SegmentedControlIndicator>
          {state.choices.map((x) => (
            <SegmentedControlItem key={x.id} value={x.id}>{x.label}</SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      {state.showDays ? (
        <div data-slot="schedule-editor-row">
          <span data-slot="schedule-editor-label">On</span>
          <div data-slot="schedule-editor-days" role="group" aria-label="Days">
            {state.days.map((d) => (
              <button key={d.id} type="button" data-slot="schedule-editor-day" aria-label={d.name} aria-pressed={d.on ? 'true' : 'false'} onClick={() => controller.day(d.id)}>{d.short}</button>
            ))}
          </div>
        </div>
      ) : null}
      {state.showDate ? (
        <div data-slot="schedule-editor-row">
          <span data-slot="schedule-editor-label">On day</span>
          <input data-slot="schedule-editor-field" data-field="date" type="number" min="1" max="31" aria-label="Day of the month" />
          {state.late ? (
            <small>Shorter months are skipped.</small>
          ) : null}
        </div>
      ) : null}
      {state.showTime ? (
        <div data-slot="schedule-editor-row">
          <span data-slot="schedule-editor-label">At</span>
          <input data-slot="schedule-editor-field" data-field="time" type="time" aria-label="Time" />
        </div>
      ) : null}
      {state.showMinute ? (
        <div data-slot="schedule-editor-row">
          <span data-slot="schedule-editor-label">At</span>
          <input data-slot="schedule-editor-field" data-field="minute" type="number" min="0" max="59" aria-label="Minutes past the hour" />
          <small>minutes past the hour</small>
        </div>
      ) : null}
      <footer data-slot="schedule-editor-foot">
        <p data-slot="schedule-editor-text" aria-live="polite">{state.text}</p>
        <code data-slot="schedule-editor-rule">{state.rule}</code>
        <ol data-slot="schedule-editor-runs" aria-label="Next runs">
          {state.runs.map((r) => (
            <li key={r.id} style={{ '--i': r.i } as CSSProperties}><span>{r.day}</span><b>{r.time}</b></li>
          ))}
        </ol>
      </footer>
    </section>
  )
}
