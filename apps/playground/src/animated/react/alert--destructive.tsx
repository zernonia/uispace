/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Alert } from '@registry/react/alert'
import { cycle, alertVariants } from '../items'

export function Example() {
  const [variant, setVariant] = useState('destructive')
  return (
    <Alert variant={variant} title={<span>Payment failed</span>}><span>Your card was declined. Update it to keep Pro.</span></Alert>
  )
}
