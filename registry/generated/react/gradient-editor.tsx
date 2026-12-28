'use client'
// Generated from registry/gradient-editor/gradient-editor.spec.mjs: edit the spec, then run `pnpm generate`.
// Build a gradient by hand: press the strip for a new colour, slide the stops, turn the line on the picture itself, and copy the CSS.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createGradientEditor, type GradientValue } from '@uispace/core/gradient-editor'
import { NumberScrubber } from './number-scrubber'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'

export interface GradientEditorProps {
  value?: GradientValue
  label?: string
  onChange?: (event: GradientValue & { css: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function GradientEditor(props: GradientEditorProps) {
  const [controller] = useState(() => createGradientEditor({ value: props.value, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange })
  })
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'gradient-editor', controller: controller, agent: {'actions':{'kind':'Pass \'linear\', \'radial\' or \'conic\'.','turn':'Set the angle in degrees.','flip':'Put the colours in the other order.','toggleSmooth':'Mix the colours in oklab, or plainly.','copy':'Copy the CSS.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="gradient-editor" data-us="" ref={root} aria-label={state.label} data-kind={state.kind} className={props.className}>
      <div data-slot="gradient-editor-view" style={{ '--paint': state.css } as CSSProperties}>
        {state.turns ? (
          <button type="button" data-slot="gradient-editor-knob" role="slider" aria-label="Angle" aria-valuemin={0} aria-valuemax={359} aria-valuenow={state.angle} aria-valuetext={state.angle + ' degrees'} style={{ '--x': state.kx, '--y': state.ky } as CSSProperties}></button>
        ) : null}
      </div>
      <div data-slot="gradient-editor-strip" role="group" aria-label="Colours. Press between two to add one" style={{ '--paint': state.strip } as CSSProperties}>
        {state.stops.map((x) => (
          <button key={x.id} type="button" data-slot="gradient-editor-stop" role="slider" aria-label="Colour stop" aria-valuemin={0} aria-valuemax={100} data-stop={x.id} aria-valuenow={x.now} aria-valuetext={x.said} data-picked={x.picked ? '' : undefined} data-away={x.away ? '' : undefined} style={{ '--x': x.x, '--c': x.color } as CSSProperties}></button>
        ))}
      </div>
      <div data-slot="gradient-editor-row">
        <span data-slot="gradient-editor-swatch">
          <input data-slot="gradient-editor-color" type="color" aria-label="Colour of this stop" />
          <input data-slot="gradient-editor-hex" type="text" aria-label="Hex" autoComplete="off" maxLength={7} />
        </span>
        <NumberScrubber label="At" unit="%" value={state.at} min={0} max={100} onValueChange={($event) => controller.place($event.value)} />
        <button type="button" data-slot="button" data-variant="outline" data-size="sm" disabled={!state.canRemove} onClick={() => controller.remove()}>Remove</button>
      </div>
      <div data-slot="gradient-editor-row">
        <SegmentedControl data-part="gradient-editor-kinds" aria-label="Kind of gradient" value={state.kind} onValueChange={($value: any) => controller.kind($value)}>
          <SegmentedControlIndicator></SegmentedControlIndicator>
          <SegmentedControlItem value="linear">Linear</SegmentedControlItem>
          <SegmentedControlItem value="radial">Radial</SegmentedControlItem>
          <SegmentedControlItem value="conic">Conic</SegmentedControlItem>
        </SegmentedControl>
        {state.turns ? (
          <NumberScrubber label="Angle" unit="°" value={state.angle} min={0} max={360} onValueChange={($event) => controller.turn($event.value)} />
        ) : null}
      </div>
      <footer data-slot="gradient-editor-foot">
        <button type="button" data-slot="button" data-variant="outline" data-size="sm" onClick={() => controller.flip()}>Flip</button>
        <button type="button" data-slot="button" data-variant="outline" data-size="sm" aria-pressed={state.smooth ? 'true' : 'false'} onClick={() => controller.toggleSmooth()}>Smooth</button>
        <button type="button" data-slot="button" data-variant="solid" data-size="sm" onClick={() => controller.copy()}>{state.copyLabel}</button>
      </footer>
    </section>
  )
}
