/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { ScrambleText } from '@registry/react/scramble-text'
import { lines, nextLine } from '../items'

export function Example() {
  const [line, setLine] = useState(lines[1])
  return (
    <div className="demo-scene scene-hero scene-departures">
      <small className="scene-eyebrow">Now boarding</small>
      <div data-slot="stack">
        <ScrambleText text={line} />
        <div data-slot="controls"><button type="button" onClick={() => setLine(nextLine(line))}>Next line</button></div>
      </div>
    </div>
  )
}
