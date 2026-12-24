/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { DeviceFrame } from '@registry/react/device-frame'

export function Example() {
  const [device, setDevice] = useState('browser')
  return (
    <div data-slot="stack">
      <DeviceFrame device={device} url={'acme.app/dashboard'}><div className="device-demo"><small>9:41</small><strong>Good morning</strong><span>Kyoto is 14° and clear</span><i className="device-demo-photo"></i><b>Today</b><em>🍵 Tea house, 10:00</em><em>⛩️ Fushimi Inari, 13:30</em><em>🍜 Ramen with Maya</em></div></DeviceFrame>
      <div data-slot="controls"><button type="button" onClick={() => setDevice('iphone')}>iPhone</button><button type="button" onClick={() => setDevice('android')}>Android</button><button type="button" onClick={() => setDevice('browser')}>Browser</button></div>
    </div>
  )
}
