import { defineParticleText, type ParticleTextElement } from '@registry-pro/web/particle-text'
import { words, nextWord } from '../items'

export function mount(root: HTMLElement) {
  defineParticleText()
  root.innerHTML = `<div data-slot="stack"><uv-particle-text></uv-particle-text><div data-slot="controls"><button type="button">Next word</button></div></div>`
  const el = root.querySelector('uv-particle-text') as ParticleTextElement
  el.text = words[0]
  root.querySelector('button')!.addEventListener('click', () => (el.text = nextWord(el.text)))
}
