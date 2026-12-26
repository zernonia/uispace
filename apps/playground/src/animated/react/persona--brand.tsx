/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Persona } from '@registry/react/persona'
import { useLog } from '../../components/react/log'
import { nextPersona, personaPals } from '../items'

export function Example() {
  const log = useLog()
  const [who, setWho] = useState('Ava Lim')
  const [act, setAct] = useState('')
  const [mode, setMode] = useState('idle')
  return (
    <div className="demo-scene scene-persona">
      <div data-slot="stack">
        <Persona name={who} size={208} variant={personaPals} brand={'#5550dc'} frame={'scallop'} finish={'glossy'} onMoveEnd={(e) => { setAct(''); log(`That was a ${e.move}`) }} />
        <div data-slot="controls"><button type="button" onClick={() => setWho(nextPersona(who))}>Someone else</button></div>
      </div>
    </div>
  )
}
