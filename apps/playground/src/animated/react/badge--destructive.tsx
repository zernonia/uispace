/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Badge } from '@registry/react/badge'
import { cycle, badgeVariants } from '../items'

export function Example() {
  const [variant, setVariant] = useState('destructive')
  return (
    <div className="demo-scene scene-badge">
      <img className="scene-wide" alt="" src="https://images.unsplash.com/photo-1508592931388-95bc7b61033d?auto=format&amp;fit=crop&amp;w=720&amp;h=300&amp;q=75" /><div className="scene-head"><b>Lofoten in winter</b><small>Added today by Ava Lim</small></div>
      <Badge variant={variant}><span>Sold out</span></Badge>
      <p className="scene-text">Twelve cabins, two ferries and one very good bakery.</p>
    </div>
  )
}
