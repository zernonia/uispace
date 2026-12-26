'use client'
// Generated from registry/budget-planner/budget-planner.spec.mjs: edit the spec, then run `pnpm generate`.
// A budget planner: two ratio sliders split income into spending and saving, and spending into needs and wants; the donut follows.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createBudgetPlanner } from '@uispace/core/blocks/budget-planner'
import { RatioSlider } from './ratio-slider'
import { DonutChart } from './donut-chart'

export interface BudgetPlannerProps {
  heading?: string
  subheading?: string
  income: number
  save?: number
  needs?: number
  currency?: string
  onChange?: (event: { needs: number; wants: number; savings: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function BudgetPlanner(props: BudgetPlannerProps) {
  const [controller] = useState(() => createBudgetPlanner({ heading: props.heading, subheading: props.subheading, income: props.income, save: props.save, needs: props.needs, currency: props.currency }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setIncome(props.income), [controller, props.income])
  useEffect(() => controller.setSave(props.save), [controller, props.save])
  useEffect(() => controller.setNeeds(props.needs), [controller, props.needs])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'budget-planner', controller: controller, agent: {'actions':{'spend':'Set the share of income that is spent, 0 to 100; the rest is saved.','needs':'Set the share of spending that goes on needs, 0 to 100; the rest is wants.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="budget-planner" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="budget-planner-grid">
        <article data-slot="block-panel" data-panel="split">
          <header data-slot="block-panel-head">
            <h3>{state.income}</h3>
            <span data-slot="block-note">a month</span>
          </header>
          <p data-slot="block-note">Spend or save</p>
          <RatioSlider leftLabel="Spend" rightLabel="Save" value={state.spend} step={5} onChange={($event) => controller.spend($event.value)} />
          <p data-slot="block-note">Of what you spend</p>
          <RatioSlider leftLabel="Needs" rightLabel="Wants" value={state.needsShare} step={5} onChange={($event) => controller.needs($event.value)} />
        </article>
        <article data-slot="block-panel" data-panel="result">
          <header data-slot="block-panel-head"><h3>Your month</h3></header>
          <DonutChart label="Monthly" data={state.slices} />
          <dl data-slot="block-figures">
            {state.figures.map((f) => (
              <div key={f.id}><dt>{f.label}{' · '}{f.share}</dt><dd>{f.value}</dd></div>
            ))}
          </dl>
          <p data-slot="block-note" aria-live="polite">{state.yearly}</p>
        </article>
      </div>
    </section>
  )
}
