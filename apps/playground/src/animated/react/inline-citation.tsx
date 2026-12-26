/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { InlineCitation } from '@registry/react/inline-citation'
import { useLog } from '../../components/react/log'
import { citedText, citedSources } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-chatlog">
      <p className="scene-ask">Why do cats purr?</p>
      <InlineCitation text={citedText} sources={citedSources} onOpen={(e) => log(`Opening source ${e.index + 1}`)} />
    </div>
  )
}
