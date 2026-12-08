// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ExpandingSearch } from '@registry/solid/expanding-search'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-bar">
      <b class="scene-brand"><i></i>Northwind</b><nav class="scene-nav"><span>Docs</span><span>Blog</span><span>Pricing</span></nav>
      <ExpandingSearch onQuery={(e) => log(`Searching for “${e.query}”`)} />
    </div>
  )
}
