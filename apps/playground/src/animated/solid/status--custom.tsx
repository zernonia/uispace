// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Status } from '@registry/solid/status'
import { cycle, statuses } from '../items'

export function Example() {
  const [status, setStatus] = createSignal('degraded')
  return (
    <div class="demo-scene scene-people">
      <span class="scene-icon scene-icon-api">⚡</span><span class="scene-who"><b>API gateway</b><small>eu-west · 99.98% this month</small></span>
      <Status status={status()} label={'Slow API responses'} />
      <span class="scene-icon scene-icon-hook">🪝</span><span class="scene-who"><b>Webhooks</b><small>us-east · 100% this month</small></span><span class="scene-pill">Online</span>
    </div>
  )
}
