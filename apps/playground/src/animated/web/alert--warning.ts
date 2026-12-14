// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAlert, type AlertElement } from '@registry/web/alert'
import { cycle, alertVariants } from '../items'

export function mount(root: HTMLElement) {
  defineAlert()
  let variant = 'warning'
  const el = document.createElement('us-alert') as AlertElement
  el.innerHTML = "<span>Update it before 1 January to keep Pro.</span><span slot=\"title\">Card expires soon</span>"
  const apply = () => {
    el.variant = variant
  }
  apply()


  root.append(el)
}
