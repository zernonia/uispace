/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { AudioPlayer } from '@registry/react/audio-player'
import { useLog } from '../../components/react/log'
import { demoTone } from '../items'

export function Example() {
  const log = useLog()
  return (
    <AudioPlayer src={demoTone} track={'Lofi tone'} onPlayChange={(e) => log(e.playing ? 'Playing' : 'Paused')} />
  )
}
