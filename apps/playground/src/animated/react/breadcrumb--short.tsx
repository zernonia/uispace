/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Breadcrumb } from '@registry/react/breadcrumb'
import { crumbs } from '../items'

export function Example() {
  return (
    <Breadcrumb items={crumbs} max={2} />
  )
}
