/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DiffViewer } from '@registry/react/diff-viewer'
import { diffBefore, diffAfter } from '../items'

export function Example() {
  return (
    <DiffViewer original={diffBefore} changed={diffAfter} file={'src/spring.ts'} mode={'split'} />
  )
}
