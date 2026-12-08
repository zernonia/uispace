// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { TextReveal } from '@registry/solid/text-reveal'
import { lines, nextLine } from '../items'

export function Example() {
  const [line, setLine] = createSignal(lines[0])
  return (
    <div data-slot="stack">
      <TextReveal text={line()} by={'letter'} />
      <div data-slot="controls"><button type="button" onClick={() => setLine(nextLine(line()))}>Next line</button></div>
    </div>
  )
}
