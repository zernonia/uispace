// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { TextReveal } from '@registry/solid/text-reveal'
import { lines, nextLine } from '../items'

export function Example() {
  const [line, setLine] = createSignal(lines[0])
  return (
    <div class="demo-scene scene-hero scene-photo scene-photo-words">
      <small class="scene-eyebrow">Our manifesto</small>
      <div data-slot="stack">
        <TextReveal text={line()} by={'letter'} />
        <div data-slot="controls"><button type="button" onClick={() => setLine(nextLine(line()))}>Next line</button></div>
      </div>
    </div>
  )
}
