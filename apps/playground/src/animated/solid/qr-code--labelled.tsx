// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { QrCode } from '@registry/solid/qr-code'

export function Example() {
  const [value, setValue] = createSignal('https://uiverse.zernonia.workers.dev')
  return (
    <div data-slot="stack">
      <QrCode value={value()} label={'Scan to open the docs'} />
      <div data-slot="controls"><button type="button" onClick={() => setValue(value().endsWith('/components/') ? 'https://uiverse.zernonia.workers.dev' : 'https://uiverse.zernonia.workers.dev/components/')}>Change link</button></div>
    </div>
  )
}
