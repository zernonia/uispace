// Generated from registry/budget-planner/budget-planner.spec.mjs: edit the spec, then run `pnpm generate`.
// A budget planner: two ratio sliders split income into spending and saving, and spending into needs and wants; the donut follows.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function BudgetPlanner(props: BudgetPlannerProps) {
  const controller = createBudgetPlanner({
    heading: props.heading,
    subheading: props.subheading,
    income: props.income,
    save: props.save,
    needs: props.needs,
    currency: props.currency,
    onChange: (event) => props.onChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.income, (value) => controller.setIncome(value))
  createEffect(() => props.save, (value) => controller.setSave(value))
  createEffect(() => props.needs, (value) => controller.setNeeds(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'budget-planner', controller: controller, agent: {'actions':{'spend':'Set the share of income that is spent, 0 to 100; the rest is saved.','needs':'Set the share of spending that goes on needs, 0 to 100; the rest is wants.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="budget-planner" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="budget-planner-grid">
        <article data-slot="block-panel" data-panel="split">
          <header data-slot="block-panel-head">
            <h3>{state().income}</h3>
            <span data-slot="block-note">a month</span>
          </header>
          <p data-slot="block-note">Spend or save</p>
          <RatioSlider leftLabel="Spend" rightLabel="Save" value={state().spend} step={5} onChange={($event) => controller.spend($event.value)} />
          <p data-slot="block-note">Of what you spend</p>
          <RatioSlider leftLabel="Needs" rightLabel="Wants" value={state().needsShare} step={5} onChange={($event) => controller.needs($event.value)} />
        </article>
        <article data-slot="block-panel" data-panel="result">
          <header data-slot="block-panel-head"><h3>Your month</h3></header>
          <DonutChart label="Monthly" data={state().slices} />
          <dl data-slot="block-figures">
            <For each={state().figures} keyed={(f: any) => f.id}>
              {(f$: () => any) => (
                <div>
                  <dt>{f$().label}{' · '}{f$().share}</dt>
                  <dd>{f$().value}</dd>
                </div>
              )}
            </For>
          </dl>
          <p data-slot="block-note" aria-live="polite">{state().yearly}</p>
        </article>
      </div>
    </section>
  )
}
