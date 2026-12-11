/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Alert } from '@registry/react/alert'
import { cycle, alertVariants } from '../items'

export function Example() {
  const [variant, setVariant] = useState('info')
  return (
    <Alert variant={variant} title={<span>Heads up</span>}><span>Maintenance is planned for Sunday at 02:00 UTC.</span></Alert>
  )
}
