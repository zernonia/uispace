// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { ToolCall } from '@registry/solid/tool-call'
import { useLog } from '../../components/solid/log'
import { toolInput, toolOutput, searchInput } from '../items'

export function Example() {
  const log = useLog()
  const [status, setStatus] = createSignal('failed')
  return (
    <ToolCall name={'search_flights'} status={status()} summary={'Looks up flights and prices.'} input={searchInput} output={'The airline did not answer in 30 seconds.'} duration={30} onApprove={(e) => { setStatus('running'); log(`Allowed${e.always ? " from now on" : " once"}`) }} onDeny={(e) => { setStatus('denied'); log(`Denied`) }} />
  )
}
