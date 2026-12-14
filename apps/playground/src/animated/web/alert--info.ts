// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAlert, type AlertElement } from '@registry/web/alert'
import { cycle, alertVariants } from '../items'

export function mount(root: HTMLElement) {
  defineAlert()
  let variant = 'info'
  const el = document.createElement('us-alert') as AlertElement
  el.innerHTML = "<span>Maintenance is planned for Sunday at 02:00 UTC.</span><span slot=\"title\">Heads up</span>"
  const apply = () => {
    el.variant = variant
  }
  apply()


  root.append(el)
}
