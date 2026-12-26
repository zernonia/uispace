// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { StreamingMessage } from '@registry/solid/streaming-message'
import { useLog } from '../../components/solid/log'
import { streamAnswers } from '../items'

export function Example() {
  const log = useLog()
  const [at, setAt] = createSignal(0)
  return (
    <div class="demo-scene scene-chatlog">
      <p class="scene-ask">Which spring should I use for a drawer?</p>
      <StreamingMessage answers={streamAnswers} index={at()} writeIn={false} onRetry={(e) => { setAt(at() === 1 ? 0 : 1); log(`Trying again`) }} onRate={(e) => log(`${e.value ? "Rated " + e.value : "Rating removed"}`)} onAnswerChange={(e) => { setAt(e.index); log(`Answer ${e.index + 1}`) }} />
    </div>
  )
}
