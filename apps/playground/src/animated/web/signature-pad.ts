// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSignaturePad, type SignaturePadElement } from '@registry/web/signature-pad'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineSignaturePad()

  const el = document.createElement('uv-signature-pad') as SignaturePadElement
  const apply = () => {
    // no props
  }
  apply()
  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, e.empty ? 'Cleared' : 'Signed')
  })
  root.append(el)
}
