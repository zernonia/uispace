// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { QrCode } from '@registry/solid/qr-code'

export function Example() {
  const [value, setValue] = createSignal('https://uispace.dev')
  return (
    <div class="demo-scene scene-ring">
      <span class="scene-who"><b>☕ Café Lua</b><small>Scan to see the menu</small></span>
      <div data-slot="stack">
        <QrCode value={value()} label={'Scan to open the docs'} />
        <div data-slot="controls"><button type="button" onClick={() => setValue(value().endsWith('/components/') ? 'https://uispace.dev' : 'https://uispace.dev/components/')}>Change link</button></div>
      </div>
    </div>
  )
}
