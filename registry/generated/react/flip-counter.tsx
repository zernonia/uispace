'use client'
// Generated from registry/flip-counter/flip-counter.spec.mjs: edit the spec, then run `pnpm generate`.
// A number on split-flap cards. Change it and every digit falls through the ones in between, several cards in the air at once. Or give it a date, and it counts down the days.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createFlipCounter, type FlipUnits } from '@uispace/core/flip-counter'

export interface FlipCounterProps {
  value?: number
  from?: number
  to?: number
  since?: number
  offset?: number
  digits?: number
  decimals?: number
  leading?: string
  trailing?: string
  separator?: string
  duration?: number
  units?: FlipUnits
  label?: string
  onDone?: (event: { value: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function FlipCounter(props: FlipCounterProps) {
  const [controller] = useState(() => createFlipCounter({ value: props.value, from: props.from, to: props.to, since: props.since, offset: props.offset, digits: props.digits, decimals: props.decimals, leading: props.leading, trailing: props.trailing, separator: props.separator, duration: props.duration, units: props.units, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onDone: props.onDone })
  })
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setFrom(props.from), [controller, props.from])
  useEffect(() => controller.setTo(props.to), [controller, props.to])
  useEffect(() => controller.setSince(props.since), [controller, props.since])
  useEffect(() => controller.setOffset(props.offset), [controller, props.offset])
  useEffect(() => controller.setDigits(props.digits), [controller, props.digits])
  useEffect(() => controller.setDecimals(props.decimals), [controller, props.decimals])
  useEffect(() => controller.setLeading(props.leading), [controller, props.leading])
  useEffect(() => controller.setTrailing(props.trailing), [controller, props.trailing])
  useEffect(() => controller.setSeparator(props.separator), [controller, props.separator])
  useEffect(() => controller.setDuration(props.duration), [controller, props.duration])
  useEffect(() => controller.setUnits(props.units), [controller, props.units])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'flip-counter', controller: controller, agent: {'actions':[]} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="flip-counter" data-us="" ref={root} role={state.timer ? 'timer' : undefined} data-timer={state.timer ? '' : undefined} className={props.className}>
      <span data-slot="sr-only">{state.said}</span>
      {state.leading ? (
        <span data-slot="flip-counter-affix" aria-hidden="true">{state.leading}</span>
      ) : null}
      {state.groups.map((g) => (
        <span key={g.key} data-slot="flip-counter-group" aria-hidden="true">
          <span data-slot="flip-counter-cells">
            {g.cells.map((c) => (
              <span key={c.key} data-slot="flip-counter-place" data-idle={c.idle ? '' : undefined} data-digit={c.digit ? '' : undefined}>
                {c.digit ? (
                  <span data-slot="flip-counter-cell" data-cell={c.id}>
                    <span data-slot="flip-counter-top" data-char={c.first}></span>
                    <span data-slot="flip-counter-bottom" data-char={c.first}></span>
                    <span data-slot="flip-counter-leaf">
                      <span data-slot="flip-counter-front"></span>
                      <span data-slot="flip-counter-back"></span>
                    </span>
                    <span data-slot="flip-counter-leaf">
                      <span data-slot="flip-counter-front"></span>
                      <span data-slot="flip-counter-back"></span>
                    </span>
                    <span data-slot="flip-counter-leaf">
                      <span data-slot="flip-counter-front"></span>
                      <span data-slot="flip-counter-back"></span>
                    </span>
                  </span>
                ) : null}
                {!c.digit ? (
                  <span data-slot="flip-counter-sign">{c.char}</span>
                ) : null}
              </span>
            ))}
          </span>
          {g.label ? (
            <small data-slot="flip-counter-label">{g.label}</small>
          ) : null}
        </span>
      ))}
      {state.trailing ? (
        <span data-slot="flip-counter-affix" aria-hidden="true">{state.trailing}</span>
      ) : null}
    </div>
  )
}
