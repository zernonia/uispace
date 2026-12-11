/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Badge } from '@registry/react/badge'
import { cycle, badgeVariants } from '../items'

export function Example() {
  const [variant, setVariant] = useState('destructive')
  return (
    <div className="demo-scene scene-badge">
      <div className="scene-head"><b>v2.4 · Twenty new blocks</b><small>Released today by Ava Lim</small></div>
      <Badge variant={variant}><span>Overdue</span></Badge>
      <p className="scene-text">Pricing sliders, cookie notices and sign-up steps, all in six frameworks.</p>
    </div>
  )
}
