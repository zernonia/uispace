/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DocsNavigator } from '@registry/react/docs-navigator'
import { useLog } from '../../components/react/log'
import { docGroups, docPages } from '../items'

export function Example() {
  const log = useLog()
  return (
    <DocsNavigator heading={'Documentation'} subheading={''} groups={docGroups} pages={docPages} onNavigate={(e) => log(`Page ${e.id}`)} />
  )
}
