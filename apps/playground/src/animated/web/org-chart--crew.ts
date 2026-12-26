// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineOrgChart, type OrgChartElement } from '@registry/web/org-chart'
import { log } from '../../components/web/log'
import { ferryCrew, yardTeam } from '../items'

export function mount(root: HTMLElement) {
  defineOrgChart()
  let who = 'noor'
  const el = document.createElement('us-org-chart') as OrgChartElement
  const apply = () => {
    el.people = yardTeam
    el.picked = who
    el.label = 'The yard'
  }
  apply()

  el.addEventListener('pick', (event) => {
    const e = (event as CustomEvent).detail
    who = e.person.id
    apply()
    log(root, `${e.person.name}, ${e.person.role}`)
  })
  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Find the cook"
  b0.addEventListener('click', () => {
    who = 'cook'
    apply()
  })
  row.append(b0)
  const b1 = document.createElement('button')
  b1.type = 'button'
  b1.textContent = "Find the captain"
  b1.addEventListener('click', () => {
    who = 'capt'
    apply()
  })
  row.append(b1)
  stack.append(el, row)
  root.append(stack)
}
