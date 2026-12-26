'use client'
// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// A guided walk through an interface: a spotlight glides from target to target with a card explaining each.
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createTour, type TourStep } from '@uispace/core/tour'

export interface TourProps {
  steps: TourStep[]
  onFinish?: (event: { completed: boolean }) => void
  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Tour(props: TourProps) {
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
    <div data-slot="tour" data-us="" ref={root} data-open={state.open ? '' : undefined} className={props.className}>
      <div data-slot="tour-stage">
        {props.children}
        {state.open ? (
          <div data-slot="tour-layer">
            <div data-slot="tour-spotlight" aria-hidden="true"></div>
            <div role="dialog" aria-modal="false" tabIndex={-1} data-slot="tour-card" aria-label={state.step?.title ?? 'Tour'}>
              <div data-slot="tour-count">{state.number}{' of '}{state.count}</div>
              <div data-slot="tour-title">{state.step?.title ?? ''}</div>
              <p data-slot="tour-body">{state.step?.body ?? ''}</p>
              <div data-slot="tour-actions">
                <button type="button" data-slot="tour-skip" onClick={() => controller.close()}>Skip</button>
                {!state.first ? (
                  <button type="button" data-slot="tour-back" onClick={() => controller.back()}>Back</button>
                ) : null}
                <button type="button" data-slot="tour-next" onClick={() => controller.next()}>{state.last ? 'Done' : 'Next'}</button>
              </div>
            </div>
          </div>
        ) : (
          <button type="button" data-slot="tour-start" onClick={() => controller.start()}>Take the tour</button>
        )}
      </div>
    </div>
  )
}
