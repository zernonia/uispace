/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { AudioPlayer } from '@registry/react/audio-player'
import { useLog } from '../../components/react/log'
import { demoTone } from '../items'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene scene-track">
      <img className="scene-cover" alt="" src="https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&amp;fit=crop&amp;w=120&amp;h=120&amp;q=75" /><span className="scene-who"><b>Low Tide</b><small>Ines Moreau · Shoreline EP</small></span>
      <AudioPlayer src={demoTone} track={'Lofi tone'} onPlayChange={(e) => log(e.playing ? 'Playing' : 'Paused')} />
    </div>
  )
}
