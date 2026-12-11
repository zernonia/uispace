// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { LogViewer } from '@registry/solid/log-viewer'
import { logLines, moreLog } from '../items'

export function Example() {
  const [lines, setLines] = createSignal(logLines.slice(0, 2))
  return (
    <div data-slot="stack">
      <LogViewer lines={lines()} heading={'deploy · api'} />
      <div data-slot="controls"><button type="button" onClick={() => setLines(moreLog(lines()))}>Stream a line</button></div>
    </div>
  )
}
