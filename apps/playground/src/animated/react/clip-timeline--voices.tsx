/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ClipTimeline } from '@registry/react/clip-timeline'
import { useLog } from '../../components/react/log'
import { filmTracks, filmClips, voiceTracks, voiceClips } from '../items'

export function Example() {
  const log = useLog()
  return (
    <ClipTimeline tracks={voiceTracks} clips={voiceClips} duration={20} time={6} label={'Episode 12'} onChange={(e) => log(`${e.clips.length} clips`)} onSelect={(e) => log(e.clip ? e.clip.label : 'Nothing chosen')} />
  )
}
