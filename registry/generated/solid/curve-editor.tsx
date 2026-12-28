// Generated from registry/curve-editor/curve-editor.spec.mjs: edit the spec, then run `pnpm generate`.
// Draw an easing or shape a spring by hand, see it move the moment you let go, and copy the CSS.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createCurveEditor, type Bezier, type CurveMode, type CurveValue } from '@uispace/core/curve-editor'
import { NumberScrubber } from './number-scrubber'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/solid/segmented-control'
import { Radio, RadioGroup } from '@ui-sdk/solid/radio'

export interface CurveEditorProps {
  mode?: CurveMode
  bezier?: Bezier
  bounce?: number
  duration?: number
  label?: string
  onChange?: (event: CurveValue) => void

  /** Added to the root element's classes. */
  class?: string
}

export function CurveEditor(props: CurveEditorProps) {
  const controller = createCurveEditor({
    mode: props.mode,
    bezier: props.bezier,
    bounce: props.bounce,
    duration: props.duration,
    label: props.label,
    onChange: (event) => props.onChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.mode, (value) => controller.setMode(value))
  createEffect(() => props.bezier, (value) => controller.setBezier(value))
  createEffect(() => props.bounce, (value) => controller.setBounce(value))
  createEffect(() => props.duration, (value) => controller.setDuration(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'curve-editor', controller: controller, agent: {'actions':{'mode':'Pass \'bezier\' or \'spring\'.','preset':'Take a ready-made curve: \'out\', \'in-out\', \'over\', \'wind-up\' or \'in\' for a bezier; \'smooth\', \'snappy\', \'bouncy\' or \'wobbly\' for a spring.','time':'Set how long it takes, in milliseconds.','bounciness':'Set a spring’s bounce, 0 to 85.','play':'Play it.','copy':'Copy the CSS.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="curve-editor" data-us="" ref={root} aria-label={state().label} data-mode={state().mode} class={props.class}>
      <header data-slot="curve-editor-head">
        <b>{state().label}</b>
        <SegmentedControl data-part="curve-editor-modes" aria-label="Kind of curve" value={state().mode} onValueChange={($value: any) => controller.mode($value)}>
          <SegmentedControlIndicator></SegmentedControlIndicator>
          <SegmentedControlItem value="bezier">Bezier</SegmentedControlItem>
          <SegmentedControlItem value="spring">Spring</SegmentedControlItem>
        </SegmentedControl>
      </header>
      <div data-slot="curve-editor-graph">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path data-line="edge" d={'M0 ' + state().zero + 'H100M0 ' + state().one + 'H100'}></path>
          <Show when={!state().spring}>
            <path data-line="arm" d={state().arm1 + state().arm2}></path>
          </Show>
          <path data-line="curve" d={state().path}></path>
        </svg>
        <i data-slot="curve-editor-dot" aria-hidden="true"></i>
        <Show when={!state().spring}>
          <button type="button" data-slot="curve-editor-handle" data-handle="a" role="slider" aria-label="Start handle" aria-valuenow="0" aria-valuetext={state().aText} style={{ '--x': state().ax, '--y': state().ay }}></button>
        </Show>
        <Show when={!state().spring}>
          <button type="button" data-slot="curve-editor-handle" data-handle="b" role="slider" aria-label="End handle" aria-valuenow="0" aria-valuetext={state().bText} style={{ '--x': state().bx, '--y': state().by }}></button>
        </Show>
        <Show when={state().spring}>
          <button type="button" data-slot="curve-editor-handle" data-handle="s" role="slider" aria-label="Spring" aria-valuenow="0" aria-valuetext={state().sText} style={{ '--x': state().sx, '--y': state().sy }}></button>
        </Show>
      </div>
      <button type="button" data-slot="curve-editor-stage" aria-label="Play it again" onClick={() => controller.play()}>
        <i data-slot="curve-editor-ball"></i>
        <i data-slot="curve-editor-tile"></i>
        <i data-slot="curve-editor-turn"></i>
      </button>
      <RadioGroup data-part="curve-editor-presets" data-variant="tiles" aria-label="Ready-made curves" value={state().preset} onValueChange={($value: any) => controller.preset($value)}>
        <For each={state().presets} keyed={(p: any) => p.id}>
          {(p$: () => any) => (
            <Radio value={p$().id}>
              <svg viewBox="-1 -6 26 32" aria-hidden="true"><path d={p$().path}></path></svg>
              <span>{p$().label}</span>
            </Radio>
          )}
        </For>
      </RadioGroup>
      <div data-slot="curve-editor-numbers">
        <NumberScrubber label="Duration" unit="ms" value={state().duration} min={100} max={3000} step={10} onValueChange={($event) => controller.time($event.value)} />
        <Show when={state().spring}>
          <NumberScrubber label="Bounce" unit="%" value={state().bounce} min={0} max={85} onValueChange={($event) => controller.bounciness($event.value)} />
        </Show>
      </div>
      <div data-slot="curve-editor-css">
        <code>{state().css}</code>
        <button type="button" data-slot="button" data-variant="solid" data-size="sm" onClick={() => controller.copy()}>{state().copyLabel}</button>
      </div>
    </section>
  )
}
