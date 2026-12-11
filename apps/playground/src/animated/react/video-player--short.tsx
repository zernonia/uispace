/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { VideoPlayer } from '@registry/react/video-player'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <VideoPlayer caption={'Dock magnify, 30 seconds'} duration={30} onPlayChange={(e) => log(e.playing ? 'Playing' : 'Paused')} />
  )
}
