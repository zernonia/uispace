// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { ScrambleText } from '@registry/solid/scramble-text'
import { lines, nextLine } from '../items'

export function Example() {
  const [line, setLine] = createSignal(lines[1])
  return (
    <div class="demo-scene scene-hero scene-departures">
      <small class="scene-eyebrow">Now boarding</small>
      <div data-slot="stack">
        <ScrambleText text={line()} />
        <div data-slot="controls"><button type="button" onClick={() => setLine(nextLine(line()))}>Next line</button></div>
      </div>
    </div>
  )
}
