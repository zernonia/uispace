// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PodcastEpisodes } from '@registry/solid/podcast-episodes'
import { useLog } from '../../components/solid/log'
import { episodes } from '../items'

export function Example() {
  const log = useLog()
  return (
    <PodcastEpisodes show={'Spring Loaded · a podcast'} heading={'Latest episodes'} episodes={episodes} onPlay={(e) => log(`${e.playing ? "Playing" : "Paused"} ${e.id}`)} />
  )
}
