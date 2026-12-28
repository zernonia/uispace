// Generated from registry/gradient-editor/gradient-editor.spec.mjs: edit the spec, then run `pnpm generate`.
// Build a gradient by hand: press the strip for a new colour, slide the stops, turn the line on the picture itself, and copy the CSS.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createGradientEditor, type GradientValue } from '@uispace/core/gradient-editor'
import { NumberScrubber } from './number-scrubber'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/solid/segmented-control'

export interface GradientEditorProps {
  value?: GradientValue
  label?: string
  onChange?: (event: GradientValue & { css: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function GradientEditor(props: GradientEditorProps) {
  const controller = createGradientEditor({
    value: props.value,
    label: props.label,
    onChange: (event) => props.onChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'gradient-editor', controller: controller, agent: {'actions':{'kind':'Pass \'linear\', \'radial\' or \'conic\'.','turn':'Set the angle in degrees.','flip':'Put the colours in the other order.','toggleSmooth':'Mix the colours in oklab, or plainly.','copy':'Copy the CSS.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="gradient-editor" data-us="" ref={root} aria-label={state().label} data-kind={state().kind} class={props.class}>
      <div data-slot="gradient-editor-view" style={{ '--paint': state().css }}>
        <Show when={state().turns}>
          <button type="button" data-slot="gradient-editor-knob" role="slider" aria-label="Angle" aria-valuemin="0" aria-valuemax="359" aria-valuenow={state().angle} aria-valuetext={state().angle + ' degrees'} style={{ '--x': state().kx, '--y': state().ky }}></button>
        </Show>
      </div>
      <div data-slot="gradient-editor-strip" role="group" aria-label="Colours. Press between two to add one" style={{ '--paint': state().strip }}>
        <For each={state().stops} keyed={(x: any) => x.id}>
          {(x$: () => any) => (
            <button type="button" data-slot="gradient-editor-stop" role="slider" aria-label="Colour stop" aria-valuemin="0" aria-valuemax="100" data-stop={x$().id} aria-valuenow={x$().now} aria-valuetext={x$().said} data-picked={x$().picked ? '' : undefined} data-away={x$().away ? '' : undefined} style={{ '--x': x$().x, '--c': x$().color }}></button>
          )}
        </For>
      </div>
      <div data-slot="gradient-editor-row">
        <span data-slot="gradient-editor-swatch">
          <input data-slot="gradient-editor-color" type="color" aria-label="Colour of this stop" />
          <input data-slot="gradient-editor-hex" type="text" aria-label="Hex" autocomplete="off" maxlength="7" />
        </span>
        <NumberScrubber label="At" unit="%" value={state().at} min={0} max={100} onValueChange={($event) => controller.place($event.value)} />
        <button type="button" data-slot="button" data-variant="outline" data-size="sm" disabled={!state().canRemove} onClick={() => controller.remove()}>Remove</button>
      </div>
      <div data-slot="gradient-editor-row">
        <SegmentedControl data-part="gradient-editor-kinds" aria-label="Kind of gradient" value={state().kind} onValueChange={($value: any) => controller.kind($value)}>
          <SegmentedControlIndicator></SegmentedControlIndicator>
          <SegmentedControlItem value="linear">Linear</SegmentedControlItem>
          <SegmentedControlItem value="radial">Radial</SegmentedControlItem>
          <SegmentedControlItem value="conic">Conic</SegmentedControlItem>
        </SegmentedControl>
        <Show when={state().turns}>
          <NumberScrubber label="Angle" unit="°" value={state().angle} min={0} max={360} onValueChange={($event) => controller.turn($event.value)} />
        </Show>
      </div>
      <footer data-slot="gradient-editor-foot">
        <button type="button" data-slot="button" data-variant="outline" data-size="sm" onClick={() => controller.flip()}>Flip</button>
        <button type="button" data-slot="button" data-variant="outline" data-size="sm" aria-pressed={state().smooth ? 'true' : 'false'} onClick={() => controller.toggleSmooth()}>Smooth</button>
        <button type="button" data-slot="button" data-variant="solid" data-size="sm" onClick={() => controller.copy()}>{state().copyLabel}</button>
      </footer>
    </section>
  )
}
