// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SitePreview } from '@registry/solid/site-preview'
import { useLog } from '../../components/solid/log'
import { previewPages } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SitePreview heading={'Your site, live'} subheading={'Click a tab.'} pages={previewPages} onOpen={(e) => log(`Opened ${e.id}`)} />
  )
}
