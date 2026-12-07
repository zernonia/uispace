// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { ScrambleText } from '@registry/solid/scramble-text'
import { lines, nextLine } from '../items'

export function Example() {
  const [line, setLine] = createSignal(lines[1])
  return (
    <div data-slot="stack">
      <ScrambleText text={line()} />
      <div data-slot="controls"><button type="button" onClick={() => setLine(nextLine(line()))}>Next line</button></div>
    </div>
  )
}
