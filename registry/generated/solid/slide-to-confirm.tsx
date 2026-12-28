// Generated from registry/slide-to-confirm/slide-to-confirm.spec.mjs: edit the spec, then run `pnpm generate`.
// For payments, deletes and anything that can’t be taken back: slide the handle across, or hold until it fills. Let go early and it springs back.
import { createEffect, createSignal, onSettled } from 'solid-js'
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
  class?: string
}

export function SlideToConfirm(props: SlideToConfirmProps) {
  const controller = createSlideToConfirm({
    label: props.label,
    mode: props.mode,
    tone: props.tone,
    status: props.status,
    pendingLabel: props.pendingLabel,
    doneLabel: props.doneLabel,
    failedLabel: props.failedLabel,
    holdFor: props.holdFor,
    disabled: props.disabled,
    onConfirm: (event) => props.onConfirm?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.mode, (value) => controller.setMode(value))
  createEffect(() => props.tone, (value) => controller.setTone(value))
  createEffect(() => props.status, (value) => controller.setStatus(value))
  createEffect(() => props.pendingLabel, (value) => controller.setPendingLabel(value))
  createEffect(() => props.doneLabel, (value) => controller.setDoneLabel(value))
  createEffect(() => props.failedLabel, (value) => controller.setFailedLabel(value))
  createEffect(() => props.holdFor, (value) => controller.setHoldFor(value))
  createEffect(() => props.disabled, (value) => controller.setDisabled(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'slide-to-confirm', controller: controller, agent: {'actions':{'reset':'Make it ready to be confirmed again.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="slide-to-confirm" data-us="" ref={root} data-mode={state().mode} data-tone={state().tone} data-status={state().status} data-armed={state().armed ? '' : undefined} data-disabled={state().disabled ? '' : undefined} class={props.class}>
      <div data-slot="slide-to-confirm-track">
        <span data-slot="slide-to-confirm-label" aria-hidden="true">{state().armed ? state().hint : state().said}</span>
        <span data-slot="slide-to-confirm-fill" aria-hidden="true">
          <span data-slot="slide-to-confirm-label">{state().armed ? state().hint : state().said}</span>
        </span>
        <button type="button" data-slot="slide-to-confirm-thumb" aria-label={state().label} disabled={state().disabled} aria-disabled={state().busy ? 'true' : undefined}>
          <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="go">
            <path d="m5 4.500 5.500 5.500L5 15.500M10.500 4.500 16 10l-5.500 5.500"></path>
          </svg>
          <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="wait"><path d="M10 3a7 7 0 1 0 7 7"></path></svg>
          <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="done"><path d="m4.500 10.500 3.800 3.800 7.500-8.300"></path></svg>
          <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="failed"><path d="m5.500 5.500 9 9M14.500 5.500l-9 9"></path></svg>
        </button>
      </div>
      <span data-slot="sr-only" role="status">{state().live}</span>
    </div>
  )
}
