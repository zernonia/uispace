/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DevExplorer } from '@registry/react/dev-explorer'
import { useLog } from '../../components/react/log'
import { fileNodes, fileContents } from '../items'

export function Example() {
  const log = useLog()
  return (
    <DevExplorer heading={'Browse the source'} subheading={'Pick a file to read it.'} files={fileNodes} contents={fileContents} onSelect={(e) => log(`Opened ${e.path}`)} />
  )
}
