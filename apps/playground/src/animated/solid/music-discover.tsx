// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { MusicDiscover } from '@registry/solid/music-discover'
import { useLog } from '../../components/solid/log'
import { albums } from '../items'

export function Example() {
  const log = useLog()
  return (
    <MusicDiscover heading={'Find your next album'} subheading={'Right to keep, left to skip.'} albums={albums} onKeep={(e) => log(`Kept ${e.id}`)} />
  )
}
