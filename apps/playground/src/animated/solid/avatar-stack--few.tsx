// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { AvatarStack } from '@registry/solid/avatar-stack'
import { people } from '../items'

export function Example() {
  return (
    <AvatarStack items={people} max={3} />
  )
}
