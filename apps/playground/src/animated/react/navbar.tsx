/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Navbar } from '@registry/react/navbar'
import { useLog } from '../../components/react/log'
import { navLinks } from '../items'

export function Example() {
  const log = useLog()
  return (
    <Navbar brand={'Northwind'} links={navLinks} value={'product'} cta={'Get started'} onNavigate={(e) => log(`Went to ${e.id}`)} />
  )
}
