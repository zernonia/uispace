/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Alert } from '@registry/react/alert'
import { cycle, alertVariants } from '../items'

export function Example() {
  const [variant, setVariant] = useState('info')
  return (
    <div data-slot="stack">
      <Alert variant={variant} icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"></circle><path d="M12 8h.01M11 12h1v5h1"></path></svg>} title={<span>Your train is on time</span>}><span>Kyoto, platform 14 at 09:33. Boarding opens ten minutes before.</span></Alert>
      <div data-slot="controls"><button type="button" onClick={() => setVariant(cycle(alertVariants, variant))}>Next tone</button></div>
    </div>
  )
}
