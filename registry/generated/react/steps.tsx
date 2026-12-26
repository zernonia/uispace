'use client'
// Generated from registry/steps/steps.spec.mjs: edit the spec, then run `pnpm generate`.
// Numbered steps; the line fills toward the current one and finished steps pop a check.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createSteps, type Step } from '@uispace/core/steps'

export interface StepsProps {
  items: Step[]
  current?: number

  /** Added to the root element's classes. */
  className?: string
}

export function Steps(props: StepsProps) {
  const [controller] = useState(() => createSteps({ items: props.items, current: props.current }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['ol']>(null)

  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => controller.setCurrent(props.current), [controller, props.current])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'steps', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <ol data-slot="steps" data-us="" ref={root} className={props.className}>
      <span data-slot="steps-line" aria-hidden="true"></span>
      {state.steps.map((step) => (
        <li key={step.id} data-slot="steps-item" data-status={step.status} aria-current={step.status === 'current' ? 'step' : undefined}>
          <span data-slot="steps-dot">{step.number}</span>
          <span data-slot="steps-label">{step.label}</span>
        </li>
      ))}
    </ol>
  )
}
