/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PodcastPlayer } from '@registry/react/podcast-player'
import { useLog } from '../../components/react/log'
import { demoTone, playerEpisodes } from '../items'

export function Example() {
  const log = useLog()
  return (
    <PodcastPlayer heading={'Listen'} subheading={'New episodes every Thursday.'} show={'Spring Loaded'} src={demoTone} episodes={playerEpisodes} onPick={(e) => log(`Episode ${e.id}`)} />
  )
}
