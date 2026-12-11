/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FileTree } from '@registry/react/file-tree'
import { useLog } from '../../components/react/log'
import { fileNodes } from '../items'

export function Example() {
  const log = useLog()
  return (
    <FileTree items={fileNodes.slice(2)} onSelect={(e) => log(`Opened ${e.path}`)} />
  )
}
