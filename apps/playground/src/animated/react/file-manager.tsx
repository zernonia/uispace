/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FileManager } from '@registry/react/file-manager'
import { useLog } from '../../components/react/log'
import { fileNodes } from '../items'

export function Example() {
  const log = useLog()
  return (
    <FileManager heading={'Files'} subheading={'Your project, and anything you drop in.'} files={fileNodes} onUpload={(e) => log(`Uploaded ${e.name}`)} onOpen={(e) => log(`Opened ${e.path}`)} />
  )
}
