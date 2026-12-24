// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAlert, type AlertElement } from '@registry/web/alert'
import { cycle, alertVariants } from '../items'

export function mount(root: HTMLElement) {
  defineAlert()
  let variant = 'info'
  const el = document.createElement('us-alert') as AlertElement
  el.innerHTML = "<span>Kyoto, platform 14 at 09:33. Boarding opens ten minutes before.</span><svg slot=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M12 8h.01M11 12h1v5h1\"></path></svg><span slot=\"title\">Your train is on time</span>"
  const apply = () => {
    el.variant = variant
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Next tone"
  b0.addEventListener('click', () => {
    variant = cycle(alertVariants, variant)
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  root.append(stack)
}
