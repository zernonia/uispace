/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DevPlayground } from '@registry/react/dev-playground'
import { useLog } from '../../components/react/log'
import { codeSample, terminalLines } from '../items'

export function Example() {
  const log = useLog()
  return (
    <DevPlayground heading={'Try it'} subheading={'Edit nothing, press Run, watch it build.'} code={codeSample} filename={'Trips.tsx'} output={terminalLines} onRun={(e) => log(`Run ${e.runs}`)} />
  )
}
