// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBudgetPlanner, type BudgetPlannerElement } from '@registry/web/budget-planner'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineBudgetPlanner()

  const el = document.createElement('us-budget-planner') as BudgetPlannerElement
  const apply = () => {
    el.heading = 'Plan your month'
    el.subheading = 'Slide the splits; the money follows.'
    el.income = 5400
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Needs ${e.needs}, wants ${e.wants}, savings ${e.savings}`)
  })
  root.append(el)
}
