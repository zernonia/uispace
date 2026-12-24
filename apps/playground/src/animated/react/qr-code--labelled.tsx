/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { QrCode } from '@registry/react/qr-code'

export function Example() {
  const [value, setValue] = useState('https://uispace.dev')
  return (
    <div className="demo-scene scene-ring">
      <span className="scene-who"><b>☕ Café Lua</b><small>Scan to see the menu</small></span>
      <div data-slot="stack">
        <QrCode value={value} label={'Scan to open the docs'} />
        <div data-slot="controls"><button type="button" onClick={() => setValue(value.endsWith('/components/') ? 'https://uispace.dev' : 'https://uispace.dev/components/')}>Change link</button></div>
      </div>
    </div>
  )
}
