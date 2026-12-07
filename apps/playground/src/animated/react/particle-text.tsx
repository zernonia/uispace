/** @jsxImportSource react */
import { useState } from 'react'
import { ParticleText } from '@registry-pro/react/particle-text'
import { words, nextWord } from '../items'

export function Example() {
  const [word, setWord] = useState(words[0])
  return (
    <div data-slot="stack">
      <ParticleText text={word} />
      <div data-slot="controls"><button type="button" onClick={() => setWord(nextWord(word))}>Next word</button></div>
    </div>
  )
}
