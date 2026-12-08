// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Navbar } from '@registry/solid/navbar'
import { useLog } from '../../components/solid/log'
import { navLinks } from '../items'

export function Example() {
  const log = useLog()
  return (
    <Navbar brand={'Northwind'} links={navLinks} value={'product'} cta={'Get started'} onNavigate={(e) => log(`Went to ${e.id}`)} />
  )
}
