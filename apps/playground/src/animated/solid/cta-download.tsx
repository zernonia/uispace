// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { CtaDownload } from '@registry/solid/cta-download'
import { useLog } from '../../components/solid/log'
import { platforms } from '../items'

export function Example() {
  const log = useLog()
  return (
    <CtaDownload heading={'Take uispace offline'} subheading={'The desktop app keeps every component, block and template on your machine, with copy-paste code for all six frameworks.'} app={'uispace for desktop'} version={'2.4'} platforms={platforms} onDownload={(e) => log(`Downloading for ${e.platform}`)} />
  )
}
