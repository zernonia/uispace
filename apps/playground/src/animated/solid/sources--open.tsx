// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Sources } from '@registry/solid/sources'
import { sourceLinks } from '../items'

export function Example() {
  return (
    <Sources items={sourceLinks} open={true} />
  )
}
