'use client'
// Generated from registry/slide-to-confirm/slide-to-confirm.spec.mjs: edit the spec, then run `pnpm generate`.
// For payments, deletes and anything that can’t be taken back: slide the handle across, or hold until it fills. Let go early and it springs back.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createSlideToConfirm, type ConfirmMode, type ConfirmStatus } from '@uispace/core/slide-to-confirm'

export interface SlideToConfirmProps {
  label?: string
  mode?: ConfirmMode
  tone?: 'primary' | 'danger'
  status?: ConfirmStatus
  pendingLabel?: string
  doneLabel?: string
  failedLabel?: string
  holdFor?: number
  disabled?: boolean
  onConfirm?: (event: { mode: ConfirmMode }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function SlideToConfirm(props: SlideToConfirmProps) {
  const [controller] = useState(() => createSlideToConfirm({ label: props.label, mode: props.mode, tone: props.tone, status: props.status, pendingLabel: props.pendingLabel, doneLabel: props.doneLabel, failedLabel: props.failedLabel, holdFor: props.holdFor, disabled: props.disabled }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onConfirm: props.onConfirm })
  })
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setMode(props.mode), [controller, props.mode])
  useEffect(() => controller.setTone(props.tone), [controller, props.tone])
  useEffect(() => controller.setStatus(props.status), [controller, props.status])
  useEffect(() => controller.setPendingLabel(props.pendingLabel), [controller, props.pendingLabel])
  useEffect(() => controller.setDoneLabel(props.doneLabel), [controller, props.doneLabel])
  useEffect(() => controller.setFailedLabel(props.failedLabel), [controller, props.failedLabel])
  useEffect(() => controller.setHoldFor(props.holdFor), [controller, props.holdFor])
  useEffect(() => controller.setDisabled(props.disabled), [controller, props.disabled])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'slide-to-confirm', controller: controller, agent: {'actions':{'reset':'Make it ready to be confirmed again.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="slide-to-confirm" data-us="" ref={root} data-mode={state.mode} data-tone={state.tone} data-status={state.status} data-armed={state.armed ? '' : undefined} data-disabled={state.disabled ? '' : undefined} className={props.className}>
      <div data-slot="slide-to-confirm-track">
        <span data-slot="slide-to-confirm-label" aria-hidden="true">{state.armed ? state.hint : state.said}</span>
        <span data-slot="slide-to-confirm-fill" aria-hidden="true">
          <span data-slot="slide-to-confirm-label">{state.armed ? state.hint : state.said}</span>
        </span>
        <button type="button" data-slot="slide-to-confirm-thumb" aria-label={state.label} disabled={state.disabled} aria-disabled={state.busy ? 'true' : undefined}>
          <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="go">
            <path d="m5 4.500 5.500 5.500L5 15.500M10.500 4.500 16 10l-5.500 5.500"></path>
          </svg>
          <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="wait"><path d="M10 3a7 7 0 1 0 7 7"></path></svg>
          <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="done"><path d="m4.500 10.500 3.800 3.800 7.500-8.300"></path></svg>
          <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="failed"><path d="m5.500 5.500 9 9M14.500 5.500l-9 9"></path></svg>
        </button>
      </div>
      <span data-slot="sr-only" role="status">{state.live}</span>
    </div>
  )
}
