// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The tour as parts: holds the steps (`steps`, each with a `target` selector inside it) and reports `finish`. Its children are your interface, with a Start and a Popup among them.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createTour, type TourStep } from '@uispace/core/tour'
import { TourContext } from './tour-context'

export interface TourRootProps {
  steps: TourStep[]
  onFinish?: (event: { completed: boolean }) => void
  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function TourRoot(props: TourRootProps) {
  const controller = createTour({
    steps: props.steps,
    onFinish: (event) => props.onFinish?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.steps, (value) => controller.setSteps(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'tour', controller: controller, agent: {'actions':{'start':'Start the tour.','next':'Go to the next stop.','back':'Go back a stop.','finish':'Finish the tour.','close':'Close the tour where it is.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <TourContext value={{ controller, state }}>
      <div data-slot="tour" data-us="" ref={root} data-open={state().open ? '' : undefined} class={props.class}><div data-slot="tour-stage">{props.children}</div></div>
    </TourContext>
  )
}
