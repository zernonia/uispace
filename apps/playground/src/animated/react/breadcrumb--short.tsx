/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Breadcrumb } from '@registry/react/breadcrumb'
import { crumbs } from '../items'

export function Example() {
  return (
    <div className="demo-scene scene-page">
      <Breadcrumb items={crumbs} max={2} />
      <b className="scene-title">Data table</b><p className="scene-text">Sortable columns, row selection and a sticky header, in six frameworks.</p>
    </div>
  )
}
