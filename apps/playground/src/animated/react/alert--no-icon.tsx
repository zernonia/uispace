/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Alert } from '@registry/react/alert'
import { cycle, alertVariants } from '../items'

export function Example() {
  const [variant, setVariant] = useState('success')
  return (
    <Alert variant={variant} title={<span>Saved</span>}><span>Your changes are live.</span></Alert>
  )
}
