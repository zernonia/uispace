'use client'
// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The tour as parts: holds the steps (`steps`, each with a `target` selector inside it) and reports `finish`. Its children are your interface, with a Start and a Popup among them.
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createTour, type TourStep } from '@uispace/core/tour'
import { TourContext } from './tour-context'

export interface TourRootProps {
  steps: TourStep[]
  onFinish?: (event: { completed: boolean }) => void
  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function TourRoot(props: TourRootProps) {
  const [controller] = useState(() => createTour({ steps: props.steps }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onFinish: props.onFinish })
  })
  useEffect(() => controller.setSteps(props.steps), [controller, props.steps])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'tour', controller: controller, agent: {'actions':{'start':'Start the tour.','next':'Go to the next stop.','back':'Go back a stop.','finish':'Finish the tour.','close':'Close the tour where it is.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <TourContext.Provider value={{ controller, state }}>
      <div data-slot="tour" data-us="" ref={root} data-open={state.open ? '' : undefined} className={props.className}><div data-slot="tour-stage">{props.children}</div></div>
    </TourContext.Provider>
  )
}
