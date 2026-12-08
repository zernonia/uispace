/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FooterColumns } from '@registry/react/footer-columns'
import { footerColumns } from '../items'

export function Example() {
  return (
    <FooterColumns brand={'Acme'} tagline={'Interfaces that move the way people expect.'} columns={footerColumns} legal={'© 2026 Acme Inc. All rights reserved.'} />
  )
}
