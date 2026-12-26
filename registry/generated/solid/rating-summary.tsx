// Generated from registry/rating-summary/rating-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// A ratings summary: the average with partly filled stars and a bar per star that grows in; choosing a bar filters the reviews by it.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createRatingSummary } from '@uispace/core/rating-summary'

export interface RatingSummaryProps {
  counts: number[]
  label?: string
  onFilter?: (event: { stars: number | null }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function RatingSummary(props: RatingSummaryProps) {
  const controller = createRatingSummary({
    counts: props.counts,
    label: props.label,
    onFilter: (event) => props.onFilter?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.counts, (value) => controller.setCounts(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'rating-summary', controller: controller, agent: {'actions':{'filter':'Show only reviews with this many stars (1 to 5). The same number again shows every review.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="rating-summary" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="rating-summary-score">
        <b>{state().average}</b>
        <span data-slot="rating-summary-stars" role="img" aria-label={state().aria}>
          <For each={state().stars} keyed={(s: any) => s.id}>
            {(s$: () => any) => (
              <i style={{ '--fill': s$().fill }}></i>
            )}
          </For>
        </span>
        <small>{state().total}</small>
      </div>
      <ul data-slot="rating-summary-bars">
        <For each={state().rows} keyed={(r: any) => r.stars}>
          {(r$: () => any) => (
            <li style={{ '--i': r$().i }}>
              <button type="button" data-slot="rating-summary-row" aria-pressed={r$().on ? 'true' : 'false'} onClick={() => controller.filter(r$().stars)}>
                <span>{r$().label}</span>
                <span data-slot="rating-summary-track" aria-hidden="true">
                  <span data-slot="rating-summary-fill" style={{ '--pct': r$().pct }}></span>
                </span>
                <span data-slot="rating-summary-count">{r$().share}</span>
              </button>
            </li>
          )}
        </For>
      </ul>
    </section>
  )
}
