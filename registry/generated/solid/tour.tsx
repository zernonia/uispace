// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// A guided walk through an interface: a spotlight glides from target to target with a card explaining each.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createTour, type TourStep } from '@uispace/core/tour'

export interface TourProps {
  steps: TourStep[]
  onFinish?: (event: { completed: boolean }) => void
  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Tour(props: TourProps) {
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
    <div data-slot="tour" data-us="" ref={root} data-open={state().open ? '' : undefined} class={props.class}>
      <div data-slot="tour-stage">
        {props.children}
        <Show when={state().open} fallback={<button type="button" data-slot="tour-start" onClick={() => controller.start()}>Take the tour</button>}>
          <div data-slot="tour-layer">
            <div data-slot="tour-spotlight" aria-hidden="true"></div>
            <div role="dialog" aria-modal="false" tabindex="-1" data-slot="tour-card" aria-label={state().step?.title ?? 'Tour'}>
              <div data-slot="tour-count">{state().number}{' of '}{state().count}</div>
              <div data-slot="tour-title">{state().step?.title ?? ''}</div>
              <p data-slot="tour-body">{state().step?.body ?? ''}</p>
              <div data-slot="tour-actions">
                <button type="button" data-slot="tour-skip" onClick={() => controller.close()}>Skip</button>
                <Show when={!state().first}>
                  <button type="button" data-slot="tour-back" onClick={() => controller.back()}>Back</button>
                </Show>
                <button type="button" data-slot="tour-next" onClick={() => controller.next()}>{state().last ? 'Done' : 'Next'}</button>
              </div>
            </div>
          </div>
        </Show>
      </div>
    </div>
  )
}
