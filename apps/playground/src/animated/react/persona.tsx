/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Persona } from '@registry/react/persona'
import { useLog } from '../../components/react/log'
import { nextPersona } from '../items'

export function Example() {
  const log = useLog()
  const [who, setWho] = useState('Kenji Mori')
  const [act, setAct] = useState('')
  const [mode, setMode] = useState('idle')
  return (
    <div className="demo-scene scene-persona">
      <div data-slot="stack">
        <Persona name={who} size={208} move={act} status={mode} onMoveEnd={(e) => { setAct(''); log(`That was a ${e.move}`) }} />
        <div data-slot="controls"><button type="button" onClick={() => setWho(nextPersona(who))}>Someone else</button><button type="button" onClick={() => setAct('hop')}>Hop</button><button type="button" onClick={() => setAct('flip')}>Flip</button><button type="button" onClick={() => setAct('burst')}>Burst</button><button type="button" onClick={() => setAct('heart')}>Heart</button><button type="button" onClick={() => setAct('melt')}>Melt</button><button type="button" onClick={() => setMode(mode === 'thinking' ? 'idle' : 'thinking')}>Think</button><button type="button" onClick={() => setMode(mode === 'asleep' ? 'idle' : 'asleep')}>Sleep</button></div>
      </div>
    </div>
  )
}
