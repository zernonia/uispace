import { Component, signal } from '@angular/core'
import { ParticleText } from '@registry-pro/angular/particle-text'
import { words, nextWord } from '../items'

@Component({
  imports: [ParticleText],
  template: `
    <div data-slot="stack">
      <us-particle-text [text]="word()" />
      <div data-slot="controls"><button type="button" (click)="word.set(nextWord(word()))">Next word</button></div>
    </div>
  `,
})
export class Example {
  protected readonly word = signal(words[0])
  protected readonly nextWord = nextWord
}
