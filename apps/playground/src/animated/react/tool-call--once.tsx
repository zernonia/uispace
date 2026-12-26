/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { ToolCall } from '@registry/react/tool-call'
import { useLog } from '../../components/react/log'
import { toolInput, toolOutput } from '../items'

export function Example() {
  const log = useLog()
  const [status, setStatus] = useState('approval')
  return (
    <div data-slot="stack">
      <ToolCall name={'delete_branch'} status={status} summary={'Deletes a branch on GitHub. This can’t be undone.'} input={({ branch: 'feature/old-login', commits: 3 })} output={toolOutput} duration={1.8} allowAlways={false} onApprove={(e) => { setStatus('running'); log(`Allowed${e.always ? " from now on" : " once"}`) }} onDeny={(e) => { setStatus('denied'); log(`Denied`) }} />
      <div data-slot="controls"><button type="button" onClick={() => setStatus('done')}>Finish the run</button><button type="button" onClick={() => setStatus('approval')}>Ask again</button></div>
    </div>
  )
}
