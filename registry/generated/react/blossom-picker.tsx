'use client'
// Generated from registry/blossom-picker/blossom-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// A colour picker that opens like a flower: pick a petal, then shade it lighter or darker on the arc beside it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createBlossomPicker } from '@uiverse/core/blossom-picker'

export interface BlossomPickerProps {
  hues?: number[]
  pastels?: number[]
  selected?: number
  shade?: number
  onChange?: (event: { color: string; hex: string; index: number; shade: number }) => void
}

export function BlossomPicker(props: BlossomPickerProps) {
  const [controller] = useState(() => createBlossomPicker({ hues: props.hues, pastels: props.pastels, selected: props.selected, shade: props.shade }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange })
  })
  useEffect(() => controller.setHues(props.hues), [controller, props.hues])
  useEffect(() => controller.setPastels(props.pastels), [controller, props.pastels])
  useEffect(() => controller.setSelected(props.selected), [controller, props.selected])
  useEffect(() => controller.setShade(props.shade), [controller, props.shade])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="blossom-picker" ref={root} style={{ '--blossom': state.color, '--blossom-base': state.base, '--blossom-light': state.light, '--blossom-dark': state.dark, '--blossom-thumb': state.thumb } as CSSProperties}>
      <div data-slot="blossom-picker-flower" role="radiogroup" aria-label="Colour">
        {state.petals.map((x) => (
          <button key={x.id} type="button" data-slot="blossom-picker-petal" role="radio" data-ring={x.ring} aria-checked={x.on ? 'true' : 'false'} aria-label={x.label} title={x.label} tabIndex={x.tab} onClick={() => controller.pick(x.i)} style={{ '--angle': x.angle, '--petal': x.color } as CSSProperties}></button>
        ))}
        <span data-slot="blossom-picker-center" aria-hidden="true"></span>
      </div>
      <div data-slot="blossom-picker-arc">
        <span data-slot="blossom-picker-thumb" role="slider" tabIndex={0} aria-label="Shade" aria-valuemin={0} aria-valuemax={100} aria-orientation="vertical" aria-valuenow={state.shade} aria-valuetext={state.shadeText}></span>
      </div>
      <output data-slot="blossom-picker-value" aria-live="polite">
        <span aria-hidden="true"></span>
        <b>{state.hex}</b>
        <small>{state.name}{' · '}{state.shadeText}</small>
      </output>
    </div>
  )
}
