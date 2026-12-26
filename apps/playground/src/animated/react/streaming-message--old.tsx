/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { StreamingMessage } from '@registry/react/streaming-message'
import { useLog } from '../../components/react/log'
import { streamAnswers } from '../items'

export function Example() {
  const log = useLog()
  const [at, setAt] = useState(0)
  return (
    <div className="demo-scene scene-chatlog">
      <p className="scene-ask">Which spring should I use for a drawer?</p>
      <StreamingMessage answers={streamAnswers} index={at} writeIn={false} onRetry={(e) => { setAt(at === 1 ? 0 : 1); log(`Trying again`) }} onRate={(e) => log(`${e.value ? "Rated " + e.value : "Rating removed"}`)} onAnswerChange={(e) => { setAt(e.index); log(`Answer ${e.index + 1}`) }} />
    </div>
  )
}
