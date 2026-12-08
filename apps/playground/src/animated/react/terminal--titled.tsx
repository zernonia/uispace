/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Terminal } from '@registry/react/terminal'
import { terminalLines } from '../items'

export function Example() {
  return (
    <Terminal lines={terminalLines} heading={'~/projects/app'} />
  )
}
