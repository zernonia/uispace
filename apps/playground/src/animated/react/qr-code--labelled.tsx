/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { QrCode } from '@registry/react/qr-code'

export function Example() {
  const [value, setValue] = useState('https://uiverse.zernonia.workers.dev')
  return (
    <div data-slot="stack">
      <QrCode value={value} label={'Scan to open the docs'} />
      <div data-slot="controls"><button type="button" onClick={() => setValue(value.endsWith('/components/') ? 'https://uiverse.zernonia.workers.dev' : 'https://uiverse.zernonia.workers.dev/components/')}>Change link</button></div>
    </div>
  )
}
