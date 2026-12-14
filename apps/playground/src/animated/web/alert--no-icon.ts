// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAlert, type AlertElement } from '@registry/web/alert'
import { cycle, alertVariants } from '../items'

export function mount(root: HTMLElement) {
  defineAlert()
  let variant = 'success'
  const el = document.createElement('us-alert') as AlertElement
  el.innerHTML = "<span>Your changes are live.</span><span slot=\"title\">Saved</span>"
  const apply = () => {
    el.variant = variant
  }
  apply()


  root.append(el)
}
