/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ClipTimeline } from '@registry/react/clip-timeline'
import { useLog } from '../../components/react/log'
import { filmTracks, filmClips } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ClipTimeline tracks={filmTracks} clips={filmClips} duration={18} time={4.2} label={'Iceland, rough cut'} onChange={(e) => log(`${e.clips.length} clips`)} onSelect={(e) => log(e.clip ? e.clip.label : 'Nothing chosen')} />
  )
}
