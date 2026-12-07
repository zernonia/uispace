// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ExpandingSearch } from '@registry/solid/expanding-search'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <ExpandingSearch onQuery={(e) => log(`Searching for “${e.query}”`)} />
  )
}
