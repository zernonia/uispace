/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ReleaseChecklist } from '@registry/react/release-checklist'
import { useLog } from '../../components/react/log'
import { releaseItems } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ReleaseChecklist heading={'Ready to ship?'} subheading={'Every box, then the button.'} version={'v1.0.0'} items={releaseItems} onRelease={(e) => log(`Released ${e.version}`)} />
  )
}
