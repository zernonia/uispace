// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSettingsBilling, type SettingsBillingElement } from '@registry/web/settings-billing'
import { log } from '../../components/web/log'
import { billingPlans, invoices } from '../items'

export function mount(root: HTMLElement) {
  defineSettingsBilling()

  const el = document.createElement('us-settings-billing') as SettingsBillingElement
  const apply = () => {
    el.plans = billingPlans
    el.plan = 'pro'
    el.card = { brand: 'Visa', last4: '4417', expires: '08/28' }
    el.invoices = invoices
    el.renews = 'Jan 9, 2027'
  }
  apply()

  el.addEventListener('changeplan', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Switched to ${e.id}`)
  })
  el.addEventListener('download', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Downloading ${e.id}`)
  })
  root.append(el)
}
