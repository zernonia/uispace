/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Badge } from '@registry/react/badge'
import { cycle, badgeVariants } from '../items'

export function Example() {
  const [variant, setVariant] = useState('outline')
  return (
    <Badge variant={variant}><span>Beta</span></Badge>
  )
}
