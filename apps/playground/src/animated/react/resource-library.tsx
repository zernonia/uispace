/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ResourceLibrary } from '@registry/react/resource-library'
import { useLog } from '../../components/react/log'
import { resources } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ResourceLibrary heading={'Learn motion, one piece at a time'} subheading={'Guides, recorded workshops and starter templates from the team.'} resources={resources} onOpen={(e) => log(`Opened ${e.id}`)} />
  )
}
