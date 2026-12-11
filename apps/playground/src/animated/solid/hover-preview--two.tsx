// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HoverPreview } from '@registry/solid/hover-preview'
import { projects } from '../items'

export function Example() {
  return (
    <HoverPreview items={projects.slice(0, 2)} />
  )
}
