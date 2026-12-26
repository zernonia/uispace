// Generated from registry/pricing-compare/pricing-compare.spec.mjs: edit the spec, then run `pnpm generate`.
// A plan comparison table: plans across the top, features down the side, ticks and values in the cells; the column under the pointer lights up.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createPricingCompare, type CompareRow } from '@uispace/core/blocks/pricing-compare'

export interface PricingCompareProps {
  title: string
  plans: string[]
  rows: CompareRow[]

  /** Added to the root element's classes. */
  class?: string
}

export function PricingCompare(props: PricingCompareProps) {
  const controller = createPricingCompare({
    title: props.title,
    plans: props.plans,
    rows: props.rows,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.plans, (value) => controller.setPlans(value))
  createEffect(() => props.rows, (value) => controller.setRows(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'pricing-compare', controller: controller, agent: {'actions':{'point':'Light one plan’s column by its index; -1 clears it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="pricing-compare" data-block="" data-us="" ref={root} class={props.class}>
      <header data-slot="block-head"><h2>{state().title}</h2></header>
      <div data-slot="pricing-compare-scroll" tabindex="0" role="region" aria-label={state().title}>
        <table data-slot="pricing-compare-table">
          <thead>
            <tr>
              <th scope="col"><span data-slot="sr-only">Feature</span></th>
              <For each={state().heads} keyed={(h: any) => h.id}>
                {(h$: () => any) => (
                  <th scope="col" data-featured={h$().featured ? '' : undefined} data-hot={h$().hot ? '' : undefined} data-col={h$().index}>{h$().name}</th>
                )}
              </For>
            </tr>
          </thead>
          <tbody>
            <For each={state().rows} keyed={(r: any) => r.id}>
              {(r$: () => any) => (
                <tr>
                  <th scope="row">{r$().feature}</th>
                  <For each={r$().cells} keyed={(c: any) => c.id}>
                    {(c$: () => any) => (
                      <td data-featured={c$().featured ? '' : undefined} data-hot={c$().hot ? '' : undefined} data-col={c$().index}>
                        <Show when={c$().yes}>
                          <span data-slot="pricing-compare-yes" role="img" aria-label="Included"></span>
                        </Show>
                        <Show when={c$().no}>
                          <span data-slot="pricing-compare-no" role="img" aria-label="Not included"></span>
                        </Show>
                        <Show when={c$().text}>
                          <span>{c$().text}</span>
                        </Show>
                      </td>
                    )}
                  </For>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </div>
    </section>
  )
}
