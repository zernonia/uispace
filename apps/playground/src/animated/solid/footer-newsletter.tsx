// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FooterNewsletter } from '@registry/solid/footer-newsletter'
import { useLog } from '../../components/solid/log'
import { newsletterColumns } from '../items'

export function Example() {
  const log = useLog()
  return (
    <FooterNewsletter brand={'uiverse'} tagline={'Motion-first components for every framework.'} columns={newsletterColumns} note={'Made in Kuala Lumpur'} onSubscribe={(e) => log(`Subscribed ${e.email}`)} onNavigate={(e) => log(`Go to ${e.label}`)} />
  )
}
