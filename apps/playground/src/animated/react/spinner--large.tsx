/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Spinner } from '@registry/react/spinner'

export function Example() {
  const [size, setSize] = useState('lg')
  return (
    <Spinner size={size} />
  )
}
