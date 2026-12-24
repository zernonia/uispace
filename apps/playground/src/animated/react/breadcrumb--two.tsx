/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Breadcrumb } from '@registry/react/breadcrumb'
import { crumbs } from '../items'

export function Example() {
  return (
    <div className="demo-scene scene-page">
      <Breadcrumb items={crumbs.slice(3)} />
      <img className="scene-wide" alt="" src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&amp;fit=crop&amp;w=720&amp;h=300&amp;q=75" /><b className="scene-title">Kyoto</b><p className="scene-text">Temples, tea houses and the best maples in Japan.</p>
    </div>
  )
}
