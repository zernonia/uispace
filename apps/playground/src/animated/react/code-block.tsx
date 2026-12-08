/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { CodeBlock } from '@registry/react/code-block'
import { useLog } from '../../components/react/log'
import { codeSample } from '../items'

export function Example() {
  const log = useLog()
  return (
    <CodeBlock code={codeSample} filename={'Trips.tsx'} highlight={'6-9'} onCopied={(e) => log('Copied the code')} />
  )
}
