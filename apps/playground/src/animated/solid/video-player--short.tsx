// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { VideoPlayer } from '@registry/solid/video-player'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <VideoPlayer caption={'Dock magnify, 30 seconds'} duration={30} onPlayChange={(e) => log(e.playing ? 'Playing' : 'Paused')} />
  )
}
