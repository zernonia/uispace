/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { WaveformTrimmer } from '@registry/react/waveform-trimmer'
import { useLog } from '../../components/react/log'
import { harbourTune } from '../items'

export function Example() {
  const log = useLog()
  return (
    <WaveformTrimmer src={harbourTune} name={'Harbour, take 3'} start={1.6} end={4.8} onChange={(e) => log(`${e.cut ? "Cut" : "Keep"} ${e.start.toFixed(1)} to ${e.end.toFixed(1)}`)} onSave={(e) => log(`${e.name}, ${Math.round(e.file.size / 1024)} KB`)} />
  )
}
