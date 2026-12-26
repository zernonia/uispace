// Generated from registry/schedule-editor/schedule-editor.spec.mjs: edit the spec, then run `pnpm generate`.
// Pick when something repeats in plain choices, read it back as a sentence, and get the cron rule. Shows the next runs too.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createScheduleEditor } from '@uispace/core/schedule-editor'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/solid/segmented-control'

export interface ScheduleEditorProps {
  value?: string
  label?: string
  runs?: number
  from?: string
  onValueChange?: (event: { value: string; text: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ScheduleEditor(props: ScheduleEditorProps) {
  const controller = createScheduleEditor({
    value: props.value,
    label: props.label,
    runs: props.runs,
    from: props.from,
    onValueChange: (event) => props.onValueChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.runs, (value) => controller.setRuns(value))
  createEffect(() => props.from, (value) => controller.setFrom(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'schedule-editor', controller: controller, agent: {'actions':{'repeat':'How often it runs: pass \'hour\', \'day\', \'week\' or \'month\'.','day':'Add or drop a weekday: pass 0 (Sunday) to 6 (Saturday).','at':'The time of day: pass \'HH:MM\'.','minutePast':'For hourly runs, the minute past the hour: pass 0 to 59.','onDate':'For monthly runs, the day of the month: pass 1 to 31.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="schedule-editor" role="group" data-us="" ref={root} aria-label={state().label} class={props.class}>
      <div data-slot="schedule-editor-row">
        <span data-slot="schedule-editor-label">Every</span>
        <SegmentedControl data-part="schedule-editor-every" aria-label="Repeat every" value={state().every} onValueChange={($value: any) => controller.repeat($value)}>
          <SegmentedControlIndicator></SegmentedControlIndicator>
          <For each={state().choices} keyed={(x: any) => x.id}>
            {(x$: () => any) => (
              <SegmentedControlItem value={x$().id}>{x$().label}</SegmentedControlItem>
            )}
          </For>
        </SegmentedControl>
      </div>
      <Show when={state().showDays}>
        <div data-slot="schedule-editor-row">
          <span data-slot="schedule-editor-label">On</span>
          <div data-slot="schedule-editor-days" role="group" aria-label="Days">
            <For each={state().days} keyed={(d: any) => d.id}>
              {(d$: () => any) => (
                <button type="button" data-slot="schedule-editor-day" aria-label={d$().name} aria-pressed={d$().on ? 'true' : 'false'} onClick={() => controller.day(d$().id)}>{d$().short}</button>
              )}
            </For>
          </div>
        </div>
      </Show>
      <Show when={state().showDate}>
        <div data-slot="schedule-editor-row">
          <span data-slot="schedule-editor-label">On day</span>
          <input data-slot="schedule-editor-field" data-field="date" type="number" min="1" max="31" aria-label="Day of the month" />
          <Show when={state().late}>
            <small>Shorter months are skipped.</small>
          </Show>
        </div>
      </Show>
      <Show when={state().showTime}>
        <div data-slot="schedule-editor-row">
          <span data-slot="schedule-editor-label">At</span>
          <input data-slot="schedule-editor-field" data-field="time" type="time" aria-label="Time" />
        </div>
      </Show>
      <Show when={state().showMinute}>
        <div data-slot="schedule-editor-row">
          <span data-slot="schedule-editor-label">At</span>
          <input data-slot="schedule-editor-field" data-field="minute" type="number" min="0" max="59" aria-label="Minutes past the hour" />
          <small>minutes past the hour</small>
        </div>
      </Show>
      <footer data-slot="schedule-editor-foot">
        <p data-slot="schedule-editor-text" aria-live="polite">{state().text}</p>
        <code data-slot="schedule-editor-rule">{state().rule}</code>
        <ol data-slot="schedule-editor-runs" aria-label="Next runs">
          <For each={state().runs} keyed={(r: any) => r.id}>
            {(r$: () => any) => (
              <li style={{ '--i': r$().i }}><span>{r$().day}</span><b>{r$().time}</b></li>
            )}
          </For>
        </ol>
      </footer>
    </section>
  )
}
