/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { ProgressRing } from '@registry/react/progress-ring'

export function Example() {
  const [value, setValue] = useState(100)
  return (
    <ProgressRing value={value} />
  )
}
