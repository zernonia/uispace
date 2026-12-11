// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Terminal } from '@registry/solid/terminal'
import { terminalLines, terminalError } from '../items'

export function Example() {
  return (
    <Terminal lines={terminalError} heading={'~/projects/app'} />
  )
}
