// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Marquee } from '@registry/solid/marquee'
import { frameworks } from '../items'

export function Example() {
  return (
    <Marquee items={frameworks} speed={140} />
  )
}
