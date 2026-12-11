/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { CodeBlock } from '@registry/react/code-block'
import { useLog } from '../../components/react/log'
import { codeSample, cssSample } from '../items'

export function Example() {
  const log = useLog()
  return (
    <CodeBlock code={cssSample} filename={'theme.css'} highlight={'6-8'} onCopied={(e) => log('Copied the code')} />
  )
}
