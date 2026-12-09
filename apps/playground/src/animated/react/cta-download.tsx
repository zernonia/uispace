/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { CtaDownload } from '@registry/react/cta-download'
import { useLog } from '../../components/react/log'
import { platforms } from '../items'

export function Example() {
  const log = useLog()
  return (
    <CtaDownload heading={'Take uiverse offline'} subheading={'The desktop app keeps every component, block and template on your machine, with copy-paste code for all six frameworks.'} app={'uiverse for desktop'} version={'2.4'} platforms={platforms} onDownload={(e) => log(`Downloading for ${e.platform}`)} />
  )
}
