import { createSignal } from 'solid-js'
import { ParticleText } from '@registry-pro/solid/particle-text'
import { words, nextWord } from '../items'

export function Example() {
  const [word, setWord] = createSignal(words[0])
  return (
    <div data-slot="stack">
      <ParticleText text={word()} />
      <div data-slot="controls"><button type="button" onClick={() => setWord(nextWord(word()))}>Next word</button></div>
    </div>
  )
}
