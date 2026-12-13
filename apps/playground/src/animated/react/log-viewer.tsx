/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { LogViewer } from '@registry/react/log-viewer'
import { logLines, moreLog } from '../items'

export function Example() {
  const [lines, setLines] = useState(logLines)
  return (
    <div data-slot="stack">
      <LogViewer lines={lines} heading={'build · uispace-site'} />
      <div data-slot="controls"><button type="button" onClick={() => setLines(moreLog(lines))}>Stream a line</button></div>
    </div>
  )
}
