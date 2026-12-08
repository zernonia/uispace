// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFooterColumns, type FooterColumnsElement } from '@registry/web/footer-columns'
import { footerColumns } from '../items'

export function mount(root: HTMLElement) {
  defineFooterColumns()

  const el = document.createElement('uv-footer-columns') as FooterColumnsElement
  const apply = () => {
    el.brand = 'Acme'
    el.tagline = 'Interfaces that move the way people expect.'
    el.columns = footerColumns
    el.legal = '© 2026 Acme Inc. All rights reserved.'
  }
  apply()

  root.append(el)
}
