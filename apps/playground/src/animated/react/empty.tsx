/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Empty } from '@registry/react/empty'

export function Example() {
  return (
    <Empty icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 7l9-4 9 4-9 4-9-4z"></path><path d="M3 12l9 4 9-4M3 17l9 4 9-4"></path></svg>} title={<span>No projects yet</span>} actions={<button data-slot="button" type="button">Create project</button>}><span>Start one and it will show up here.</span></Empty>
  )
}
