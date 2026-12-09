/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PodcastEpisodes } from '@registry/react/podcast-episodes'
import { useLog } from '../../components/react/log'
import { episodes } from '../items'

export function Example() {
  const log = useLog()
  return (
    <PodcastEpisodes show={'Spring Loaded · a podcast'} heading={'Latest episodes'} episodes={episodes} onPlay={(e) => log(`${e.playing ? "Playing" : "Paused"} ${e.id}`)} />
  )
}
