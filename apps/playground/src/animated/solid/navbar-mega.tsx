// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { NavbarMega } from '@registry/solid/navbar-mega'
import { useLog } from '../../components/solid/log'
import { megaMenus } from '../items'

export function Example() {
  const log = useLog()
  return (
    <NavbarMega brand={'uiverse'} menus={megaMenus} links={['Pricing', 'Blog']} cta={'Get started'} onNavigate={(e) => log(`Go to ${e.id}`)} />
  )
}
