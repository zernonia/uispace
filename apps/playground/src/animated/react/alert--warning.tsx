/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Alert } from '@registry/react/alert'
import { cycle, alertVariants } from '../items'

export function Example() {
  const [variant, setVariant] = useState('warning')
  return (
    <Alert variant={variant} title={<span>Card expires soon</span>}><span>Update it before 1 January to keep Pro.</span></Alert>
  )
}
