/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { TextReveal } from '@registry/react/text-reveal'
import { lines, nextLine } from '../items'

export function Example() {
  const [line, setLine] = useState(lines[0])
  return (
    <div className="demo-scene scene-hero scene-photo scene-photo-words">
      <small className="scene-eyebrow">Our manifesto</small>
      <div data-slot="stack">
        <TextReveal text={line} by={'letter'} />
        <div data-slot="controls"><button type="button" onClick={() => setLine(nextLine(line))}>Next line</button></div>
      </div>
    </div>
  )
}
