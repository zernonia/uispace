/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { ProgressRing } from '@registry/react/progress-ring'

export function Example() {
  const [value, setValue] = useState(7)
  return (
    <ProgressRing value={value} max={10} />
  )
}
