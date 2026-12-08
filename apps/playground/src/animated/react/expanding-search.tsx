/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ExpandingSearch } from '@registry/react/expanding-search'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-bar">
      <b className="scene-brand"><i></i>Northwind</b><nav className="scene-nav"><span>Docs</span><span>Blog</span><span>Pricing</span></nav>
      <ExpandingSearch onQuery={(e) => log(`Searching for “${e.query}”`)} />
    </div>
  )
}
