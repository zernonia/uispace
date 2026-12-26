// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { InlineCitation } from '@registry/solid/inline-citation'
import { useLog } from '../../components/solid/log'
import { citedText, citedSources } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene scene-chatlog">
      <p class="scene-ask">Why do cats purr?</p>
      <InlineCitation text={citedText} sources={citedSources} onOpen={(e) => log(`Opening source ${e.index + 1}`)} />
    </div>
  )
}
