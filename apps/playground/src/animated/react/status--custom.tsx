/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Status } from '@registry/react/status'
import { cycle, statuses } from '../items'

export function Example() {
  const [status, setStatus] = useState('degraded')
  return (
    <div className="demo-scene scene-people">
      <span className="scene-icon scene-icon-api">⚡</span><span className="scene-who"><b>API gateway</b><small>eu-west · 99.98% this month</small></span>
      <Status status={status} label={'Slow API responses'} />
      <span className="scene-icon scene-icon-hook">🪝</span><span className="scene-who"><b>Webhooks</b><small>us-east · 100% this month</small></span><span className="scene-pill">Online</span>
    </div>
  )
}
