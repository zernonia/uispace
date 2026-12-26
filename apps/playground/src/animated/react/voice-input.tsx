/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { VoiceInput } from '@registry/react/voice-input'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <VoiceInput sample={'Remind me to water the plants on Friday, and ask Kenji whether the greenhouse key is still under the blue pot.'} placeholder={'Press the microphone and talk'} onStop={(e) => log(`${e.seconds}s: ${e.text || "nothing said"}`)} onCancel={(e) => log(`Cancelled`)} />
  )
}
