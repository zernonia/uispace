/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { VoiceInput } from '@registry/react/voice-input'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <VoiceInput placeholder={'Press the microphone and say something'} onStop={(e) => log(`${e.seconds}s: ${e.text || "nothing said"}`)} onCancel={(e) => log(`Cancelled`)} />
  )
}
