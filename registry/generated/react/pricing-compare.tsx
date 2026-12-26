'use client'
// Generated from registry/pricing-compare/pricing-compare.spec.mjs: edit the spec, then run `pnpm generate`.
// A plan comparison table: plans across the top, features down the side, ticks and values in the cells; the column under the pointer lights up.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPricingCompare, type CompareRow } from '@uispace/core/blocks/pricing-compare'

export interface PricingCompareProps {
  title: string
  plans: string[]
  rows: CompareRow[]

  /** Added to the root element's classes. */
  className?: string
}

export function PricingCompare(props: PricingCompareProps) {
  const [controller] = useState(() => createPricingCompare({ title: props.title, plans: props.plans, rows: props.rows }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setPlans(props.plans), [controller, props.plans])
  useEffect(() => controller.setRows(props.rows), [controller, props.rows])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'pricing-compare', controller: controller, agent: {'actions':{'point':'Light one plan’s column by its index; -1 clears it.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="pricing-compare" data-block="" data-us="" ref={root} className={props.className}>
      <header data-slot="block-head"><h2>{state.title}</h2></header>
      <div data-slot="pricing-compare-scroll" tabIndex={0} role="region" aria-label={state.title}>
        <table data-slot="pricing-compare-table">
          <thead>
            <tr>
              <th scope="col"><span data-slot="sr-only">Feature</span></th>
              {state.heads.map((h) => (
                <th key={h.id} scope="col" data-featured={h.featured ? '' : undefined} data-hot={h.hot ? '' : undefined} data-col={h.index}>{h.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {state.rows.map((r) => (
              <tr key={r.id}>
                <th scope="row">{r.feature}</th>
                {r.cells.map((c) => (
                  <td key={c.id} data-featured={c.featured ? '' : undefined} data-hot={c.hot ? '' : undefined} data-col={c.index}>
                    {c.yes ? (
                      <span data-slot="pricing-compare-yes" role="img" aria-label="Included"></span>
                    ) : null}
                    {c.no ? (
                      <span data-slot="pricing-compare-no" role="img" aria-label="Not included"></span>
                    ) : null}
                    {c.text ? (
                      <span>{c.text}</span>
                    ) : null}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
