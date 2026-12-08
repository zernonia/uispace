// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { LogosMarquee } from '@registry/solid/logos-marquee'
import { logoNames } from '../items'

export function Example() {
  return (
    <LogosMarquee heading={'Trusted by teams shipping every day'} logos={logoNames} />
  )
}
